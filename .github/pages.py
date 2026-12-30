"""Read-only release checks. No Pages credentials or deployment API."""
import hashlib
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tarfile
import time
import zipfile

REPO = "jcjimenezmont/jcjimenezmont.github.io"
OWNER = "220719687"
BASELINE = "29291de25d677811e0eaa1fabb5895401ced4972d6984f424f4ad96b120bdde9"
LOCK = "a519ce412b91cd69c5f7bc6aae81ab1cd37dcf235700e04f43a47c0d98b90ed3"


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def api(path):
    return subprocess.check_output(["gh", "api", f"repos/{REPO}/{path}"],
                                   stderr=subprocess.PIPE, timeout=45)


def uploaded(env):
    # The REST index and ZIP can lag a successful upload. Never retry a
    # mismatched listing, change IDs, or retry a deployment.
    artifact_id = env["ARTIFACT_ID"]
    require(artifact_id.isdigit(), "Missing upload ID")
    for delay in (0, 2, 4, 8):
        time.sleep(delay)
        listing = json.loads(api(f"actions/runs/{env['GITHUB_RUN_ID']}/artifacts"))
        if listing["total_count"] == 0 and not listing["artifacts"]:
            continue
        require(listing["total_count"] == len(listing["artifacts"]) == 1
                and str(listing["artifacts"][0]["id"]) == artifact_id, "Unexpected upload")
        try:
            return listing, api(f"actions/artifacts/{artifact_id}/zip")
        except subprocess.CalledProcessError as error:
            if b"HTTP 404" not in (error.stderr or b""):
                raise
    raise ValueError("New artifact unavailable")


def authorize(env, branch, runs):
    expected = dict(GITHUB_REPOSITORY=REPO, GITHUB_REPOSITORY_OWNER_ID=OWNER,
                    GITHUB_ACTOR_ID=OWNER, GITHUB_TRIGGERING_ACTOR="jcjimenezmont",
                    GITHUB_EVENT_NAME="workflow_dispatch", GITHUB_RUN_ATTEMPT="1",
                    GITHUB_REF="refs/heads/main", GITHUB_REF_PROTECTED="true")
    require(all(env.get(k) == v for k, v in expected.items()), "Unauthorized dispatch")
    revision = env["GITHUB_SHA"]
    require(revision == env["APPROVED_SHA"] == branch["commit"]["sha"]
            and branch["protected"], "Unapproved or stale revision")
    require(runs and runs[0]["head_sha"] == revision and runs[0]["conclusion"] == "success"
            and runs[0]["head_branch"] == "main" and runs[0]["event"] == "push",
            "Missing successful main CI")


def manifest(files):
    lines = "".join(f"{sha(files[name])}  /{name}\n" for name in sorted(files))
    require(sha(lines.encode()) == BASELINE, "Unreviewed site bytes or inventory")
    return BASELINE


def check_dist(root):
    require(not root.is_symlink() and root.is_dir(), "Bad root")
    files = {}
    directories = set()
    for path in root.rglob("*"):
        require(not path.is_symlink(), "Symlink")
        if path.is_dir():
            directories.add(path.relative_to(root))
        else:
            require(path.is_file() and path.stat().st_nlink == 1, "Linked or special file")
            files[path.relative_to(root).as_posix()] = path.read_bytes()
    manifest(files)
    require(directories == {Path(name).parent for name in files} - {Path(".")},
            "Unexpected directory before upload")


def archive_manifest(data):
    # Also embedded in the checkout-free protected job. Tests enforce parity.
    files, directories = {}, set()
    with tarfile.open(fileobj=io.BytesIO(data), mode="r:") as tar:
        for entry in tar:
            directory = entry.type == tarfile.DIRTYPE
            name = entry.name
            raw = data[entry.offset:entry.offset + 100].rstrip(b"\0")
            expected = (name + ("/" if directory else "")).encode()
            if (entry.offset_data != entry.offset + 512 or raw != expected
                    or not raw.startswith(b"./") or b".." in raw or b"\\" in raw
                    or entry.linkname or entry.size < 0 or entry.size > 204400):
                raise ValueError("Invalid Pages TAR header")
            if directory:
                if name in directories or entry.size or entry.mode not in (0o755, 0o775):
                    raise ValueError("Unexpected directory")
                directories.add(name)
            else:
                if (entry.type != tarfile.REGTYPE or name in files
                        or entry.mode not in (0o644, 0o664)):
                    raise ValueError("Unexpected file")
                files[name] = hashlib.sha256(tar.extractfile(entry).read()).hexdigest()
        if len(data) - tar.offset < 1024 or any(data[tar.offset:]):
            raise ValueError("Unexpected TAR trailer")
    if directories != {name.rsplit("/", 1)[0] for name in files}:
        raise ValueError("Missing or unexpected directory")
    lines = "".join(f"{files[name]}  /{name[2:]}\n" for name in sorted(files))
    return hashlib.sha256(lines.encode()).hexdigest()


def contents(data):
    digest = archive_manifest(data)
    require(digest == BASELINE, "Unreviewed archive")
    return digest


def select(env, listing, transport, local_tar):
    run, attempt, revision = (env[k] for k in ("GITHUB_RUN_ID", "GITHUB_RUN_ATTEMPT", "GITHUB_SHA"))
    name = f"pages-{run}-{attempt}-{revision}"
    require(attempt == "1" and listing["total_count"] == len(listing["artifacts"]) == 1,
            "Ambiguous run")
    item = listing["artifacts"][0]
    require(item["name"] == name and str(item["id"]) == env["ARTIFACT_ID"]
            and not item["expired"] and item["workflow_run"]["head_sha"] == revision
            and str(item["workflow_run"]["id"]) == run, "Wrong artifact or origin")
    digest = sha(transport)
    require(item["digest"] == "sha256:" + digest, "Wrong ZIP")
    with zipfile.ZipFile(io.BytesIO(transport)) as z:
        require(z.namelist() == ["artifact.tar"] and z.infolist()[0].file_size < 500000,
                "Unexpected payload")
        archive = z.read("artifact.tar")
    require(archive == local_tar, "Wrong tar")
    return dict(repository=REPO, revision=revision, workflow=env["GITHUB_WORKFLOW_SHA"],
                run=run, attempt=attempt, name=name, id=item["id"], transport=digest,
                archive=sha(archive), content=contents(archive), lock=LOCK)


if __name__ == "__main__":
    env = os.environ
    mode, = sys.argv[1:]
    if mode == "authorize":
        runs = json.loads(api("actions/workflows/ci.yml/runs?branch=main&event=push&head_sha="
                              + env["GITHUB_SHA"]))["workflow_runs"]
        authorize(env, json.loads(api("branches/main")), runs)
    elif mode == "audits":
        # A change in either direction needs a fresh review, even a clean report.
        for flags in ([], ["--omit=dev"]):
            result = subprocess.run(["npm", "audit", "--json", *flags],
                                    stdout=subprocess.PIPE, timeout=120)
            report = json.loads(result.stdout)
            digest = sha(json.dumps(report["vulnerabilities"], sort_keys=True).encode())
            print(flags, digest, report["metadata"]["vulnerabilities"])
            require(result.returncode == 1 and "error" not in report and digest ==
                    "8261e9e56bb7ad39e675a5a7f84bdf23937e71d1f55410d5fb80178a67c41459",
                    "Audit unavailable or different from issue #6")
    elif mode == "check-dist":
        require(sha(Path("package-lock.json").read_bytes()) == LOCK, "Lock changed")
        check_dist(Path("dist"))
    elif mode == "verify":
        listing, transport = uploaded(env)
        local_tar = Path(env["RUNNER_TEMP"], "artifact.tar").read_bytes()
        record = select(env, listing, transport, local_tar)
        require(record["workflow"] == record["revision"], "Workflow SHA mismatch")
        with open(env["GITHUB_OUTPUT"], "a") as out:
            for field in ("id", "transport", "archive"):
                print(f"{field}={record[field]}", file=out)
        with open(env["GITHUB_STEP_SUMMARY"], "a") as summary:
            print("### Verified candidate\n\n    " + json.dumps(record, sort_keys=True), file=summary)
        print(json.dumps(record, sort_keys=True))
    else:
        sys.exit("Unknown operation")
