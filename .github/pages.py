"""Read-only release checks. No Pages credentials or deployment API."""
import hashlib
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tarfile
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
    return subprocess.check_output(["gh", "api", f"repos/{REPO}/{path}"], timeout=45)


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


def package(root):
    require(not root.is_symlink() and root.is_dir(), "Bad root")
    files = {}
    for path in root.rglob("*"):
        require(not path.is_symlink(), "Symlink")
        if not path.is_dir():
            require(path.is_file() and path.stat().st_nlink == 1, "Linked or special file")
            files[path.relative_to(root).as_posix()] = path.read_bytes()
    manifest(files)
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode="w", format=tarfile.USTAR_FORMAT) as tar:
        for name, data in sorted(files.items()):
            entry = tarfile.TarInfo(name)
            entry.size = len(data)
            tar.addfile(entry, io.BytesIO(data))
    return buf.getvalue()


def contents(data):
    files = {}
    with tarfile.open(fileobj=io.BytesIO(data), mode="r:") as tar:
        for entry in tar:
            name = entry.name
            require(entry.isfile() and name not in files and not name.startswith("/")
                    and ".." not in name.split("/") and entry.size <= 204400, "Unsafe entry")
            files[name] = tar.extractfile(entry).read()
    return manifest(files)


def select(env, listing, transport):
    run, attempt, revision = (env[k] for k in ("GITHUB_RUN_ID", "GITHUB_RUN_ATTEMPT", "GITHUB_SHA"))
    name = f"pages-{run}-{attempt}-{revision}"
    require(attempt == "1" and listing["total_count"] == len(listing["artifacts"]) == 1,
            "Ambiguous run")
    item = listing["artifacts"][0]
    require(item["name"] == name and str(item["id"]) == env["ARTIFACT_ID"]
            and not item["expired"] and item["workflow_run"]["head_sha"] == revision
            and str(item["workflow_run"]["id"]) == run, "Wrong artifact or origin")
    digest = sha(transport)
    require(item["digest"] == "sha256:" + digest and
            env["TRANSPORT"].removeprefix("sha256:") == digest, "Wrong ZIP")
    with zipfile.ZipFile(io.BytesIO(transport)) as z:
        require(z.namelist() == ["artifact.tar"] and z.infolist()[0].file_size < 500000,
                "Unexpected payload")
        archive = z.read("artifact.tar")
    require(sha(archive) == env["ARCHIVE"], "Wrong tar")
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
    elif mode == "pack":
        require(sha(Path("package-lock.json").read_bytes()) == LOCK, "Lock changed")
        archive = package(Path("dist"))
        contents(archive)
        Path(env["RUNNER_TEMP"], "artifact.tar").write_bytes(archive)
        with open(env["GITHUB_OUTPUT"], "a") as out:
            print("archive=" + sha(archive), file=out)
    elif mode == "verify":
        listing = json.loads(api(f"actions/runs/{env['GITHUB_RUN_ID']}/artifacts"))
        record = select(env, listing, api(f"actions/artifacts/{env['ARTIFACT_ID']}/zip"))
        require(record["workflow"] == record["revision"], "Workflow SHA mismatch")
        with open(env["GITHUB_STEP_SUMMARY"], "a") as summary:
            print("### Verified candidate\n\n    " + json.dumps(record, sort_keys=True), file=summary)
        print(json.dumps(record, sort_keys=True))
    else:
        sys.exit("Unknown operation")
