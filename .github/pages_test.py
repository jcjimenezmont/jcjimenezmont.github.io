"""Offline denial tests. Only synthetic identifiers are used."""
from copy import deepcopy
import io
import inspect
import tarfile
from pathlib import Path
import tempfile
import unittest
import zipfile

from pages import (authorize, uploaded, check_dist, archive_manifest, manifest, select, contents, sha, REPO,
                   OWNER, BASELINE, LOCK)


def specimen(change=None):
    """Test data only. Production packaging belongs to the pinned action."""
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode="w", format=tarfile.GNU_FORMAT) as tar:
        tar.add("dist", arcname=".", filter=change)
    return buf.getvalue()


class Gates(unittest.TestCase):
    def setUp(self):
        self.env = dict(GITHUB_REPOSITORY=REPO, GITHUB_ACTOR_ID=OWNER,
                        GITHUB_REPOSITORY_OWNER_ID=OWNER, GITHUB_RUN_ATTEMPT="1",
                        GITHUB_REF_PROTECTED="true", GITHUB_REF="refs/heads/main",
                        GITHUB_TRIGGERING_ACTOR="jcjimenezmont", GITHUB_RUN_ID="11",
                        GITHUB_EVENT_NAME="workflow_dispatch", APPROVED_SHA="a"*40,
                        GITHUB_SHA="a"*40, GITHUB_WORKFLOW_SHA="a"*40)
        self.branch = {"protected": True, "commit": {"sha": "a"*40}}
        self.ci = [dict(head_sha="a"*40, head_branch="main", event="push", conclusion="success")]

    def test_owner(self):
        authorize(self.env, self.branch, self.ci)

    def test_refusals(self):
        for key, value in [
            ("GITHUB_EVENT_NAME", "pull_request"), ("GITHUB_EVENT_NAME", "push"),
            ("GITHUB_ACTOR_ID", "0"), ("GITHUB_TRIGGERING_ACTOR", "other"),
            ("GITHUB_REPOSITORY", "other/fork"), ("GITHUB_RUN_ATTEMPT", "2"),
            ("GITHUB_REF", "refs/tags/main"), ("GITHUB_REF", "refs/heads/topic"),
            ("GITHUB_REF_PROTECTED", "false"), ("APPROVED_SHA", "stale")
        ]:
            with self.subTest(key=key, value=value), self.assertRaises(ValueError):
                authorize(dict(self.env, **{key: value}), self.branch, self.ci)
        for branch, runs in [(dict(self.branch, protected=False), self.ci),
                             (dict(self.branch, commit={"sha":"new"}), self.ci),
                             (self.branch, []), (self.branch, [dict(self.ci[0], conclusion="failure")])]:
            with self.assertRaises(ValueError):
                authorize(self.env, branch, runs)

    def test_promotion_preflight(self):
        # Exercise the exact inline code without a runner, token or network.
        import json
        import os
        import textwrap
        from unittest.mock import patch

        workflow = Path(".github/workflows/pages.yml").read_text()
        self.assertIn("needs.validate.result == 'success' && inputs.promote", workflow)
        self.assertIn("if: success() && steps.preflight.outputs.verified_name != ''", workflow)
        self.assertIn("artifact_name: ${{ steps.preflight.outputs.verified_name }}", workflow)
        self.assertEqual(workflow.count("uses: actions/upload-pages-artifact@184611a949513b20f61dfa428290541c8711cfdf"), 1)
        self.assertNotIn("actions/upload-artifact@", workflow)
        self.assertIn("include-hidden-files: true", workflow)
        self.assertIn("steps.upload.outputs.artifact_id", workflow)
        self.assertLess(workflow.index("pages.py check-dist"), workflow.index("id: upload"))
        self.assertEqual(workflow.count("uses:"), 4)
        self.assertIn("type: boolean\n        default: false", workflow)
        self.assertEqual(workflow.count("pages: write"), 1)
        self.assertEqual(workflow.count("id-token: write"), 1)
        self.assertEqual(workflow.count("uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346"), 1)
        self.assertNotIn("actions/checkout", workflow.split("  deploy:")[1])
        self.assertIn("cancel-in-progress: false", workflow)
        code = textwrap.dedent(workflow.split("python3 -I - <<'PY'\n")[1].split("\n          PY\n")[0])
        self.assertIn(inspect.getsource(archive_manifest), code)
        revision = self.env["GITHUB_SHA"]
        name = "pages-11-1-" + revision
        raw = specimen()
        stream = io.BytesIO()
        with zipfile.ZipFile(stream, "w") as archive:
            archive.writestr("artifact.tar", raw)
        data = stream.getvalue()
        digest = sha(data)
        proof = dict(repository=REPO, workflow=revision, revision=revision, run="11",
                     attempt="1", id=123, name=name, transport=digest, archive=sha(raw),
                     content=BASELINE, lock=LOCK)
        approval = dict(proof=proof, decision="GO", risk="approved", owner=int(OWNER),
                        name_resolution="accepted", serving="approved", issued=100, deploy_until=200, serve_until=300)
        api = {
            "branches/main": self.branch,
            "actions/workflows/ci.yml/runs?branch=main&event=push&head_sha="+revision:
                dict(workflow_runs=self.ci),
            "environments/github-pages": dict(id=32421601621, can_admins_bypass=False,
                deployment_branch_policy=dict(custom_branch_policies=True, protected_branches=False),
                protection_rules=[dict(type="required_reviewers", prevent_self_review=False,
                                       reviewers=[dict(reviewer=dict(id=int(OWNER)))])]),
            "environments/github-pages/deployment-branch-policies":
                dict(total_count=1, branch_policies=[dict(type="branch", name="main")]),
            "actions/runs/11/approvals": [dict(state="approved", user=dict(id=int(OWNER)),
                                                environments=[dict(id=32421601621)])],
            "actions/runs/11/artifacts": dict(total_count=1, artifacts=[
                dict(id=123, name=name, expired=False, digest="sha256:"+digest,
                     workflow_run=dict(head_sha=revision, id=11))]),
        }

        def request(args, timeout):
            key = args[2].removeprefix("repos/"+REPO+"/")
            return data if key == "actions/artifacts/123/zip" else json.dumps(api[key]).encode()

        def run(payload=None, **changes):
            with tempfile.TemporaryDirectory() as tmp:
                output = Path(tmp)/"outputs"
                env = dict(self.env, ID="123", ZIP_SHA=digest, TAR_SHA=proof["archive"],
                           REQUESTED_SHA=revision, GITHUB_OUTPUT=str(output),
                           APPROVAL=json.dumps(dict(approval, **changes)) if payload is None else payload)
                with patch.dict(os.environ, env, clear=True), patch("time.time", return_value=150), \
                        patch("subprocess.check_output", side_effect=request):
                    exec(code, {})
                self.assertEqual(output.read_text().strip(), "verified_name="+name)

        run()
        for value in ["", "not-json", "{}", "null", '{"owner":1,"owner":2}']:
            with self.subTest(value=value), self.assertRaises((ValueError, TypeError, SystemExit)):
                run(payload=value)
        for change in [dict(decision="NO"), dict(risk="unsigned"), dict(deploy_until=150),
                       dict(issued=151), dict(serve_until=1799017201), dict(deploy_until=99999),
                       dict(issued=True), dict(serve_until=160), dict(deploy_until=180.5),
                       dict(owner=1), dict(serving="pending"), dict(name_resolution="pending"),
                       dict(extra="ambiguous")]:
            with self.subTest(change=change), self.assertRaises(SystemExit):
                run(**change)
        for field in proof:
            with self.subTest(field=field), self.assertRaises(SystemExit):
                run(proof=dict(proof, **{field: 234 if field=="id" else "unexpected"}))
        for key, value in [("actions/runs/11/approvals", []),
                           ("actions/runs/11/approvals", [dict(state="rejected")]),
                           ("actions/runs/11/artifacts", dict(total_count=0, artifacts=[])),
                           ("actions/runs/11/artifacts", dict(total_count=2, artifacts=[{},{}]))]:
            with patch.dict(api, {key:value}), self.assertRaises(SystemExit):
                run()
        item = api["actions/runs/11/artifacts"]["artifacts"][0]
        for field, value in dict(expired=True, id=999, name="other", digest="wrong").items():
            with patch.dict(item, {field:value}), self.assertRaises(SystemExit):
                run()
        with patch.dict(os.environ, dict(self.env, REQUESTED_SHA=revision)), \
                patch("subprocess.check_output", side_effect=TimeoutError), self.assertRaises(TimeoutError):
            exec(code, {})
        api["environments/github-pages"]["can_admins_bypass"] = True
        with self.assertRaises(SystemExit):
            run()

    def test_deployment_identity(self):
        import json
        import os
        import textwrap
        from unittest.mock import patch

        workflow = Path(".github/workflows/pages.yml").read_text()
        code = textwrap.dedent(workflow.split("python3 -I - <<'PY'\n")[2].split("\n          PY\n")[0])
        listed = workflow.split("<<'MANIFEST'\n")[1].split("\n          MANIFEST")[0]
        self.assertEqual(sha((textwrap.dedent(listed)+"\n").encode()), BASELINE)
        origin = "https://jcjimenezmont.github.io/"
        revision = self.env["GITHUB_SHA"]
        deployment = dict(id=555, sha=revision, environment="github-pages")
        status = dict(state="success", environment_url=origin,
                      log_url=f"https://github.com/{REPO}/actions/runs/11/job/222")
        item = dict(id=123, name="pages-11-1-"+revision, expired=False,
                    workflow_run=dict(head_sha=revision, id=11), digest="sha256:digest")
        api = {"deployments?environment=github-pages&per_page=1": [deployment],
               "deployments/555/statuses?per_page=1": [status],
               "actions/runs/11/artifacts": dict(total_count=1, artifacts=[item])}
        def request(args, timeout):
            return json.dumps(api[args[2].removeprefix("repos/"+REPO+"/")]).encode()
        with patch.dict(os.environ, dict(self.env, PAGE_URL=origin, ID="123", ZIP_SHA="digest")), \
                patch("subprocess.check_output", side_effect=request), patch("builtins.print"):
            exec(code, {})
            for obj, change in [(deployment, dict(sha="stale")), (status, dict(state="failure")),
                                (status, dict(log_url=status["log_url"].replace("/11/", "/111/"))),
                                (status, dict(environment_url="https://example.org/")),
                                (item, dict(id=999)), (item, dict(digest="wrong"))]:
                with patch.dict(obj, change), self.assertRaises(SystemExit):
                    exec(code, {})

    def test_pages_layout(self):
        check_dist(Path("dist"))
        self.assertEqual(contents(specimen()), BASELINE)
        for missing in (".", "./.gitkeep", "./blog"):
            with self.subTest(missing=missing), self.assertRaises(ValueError):
                contents(specimen(lambda f: None if f.name == missing else f))
        def mutate(entry):
            if entry.name == "./index.html":
                setattr(entry, field, value)
            return entry
        for field, value in [
            ("name", "index.html"), ("name", "/index.html"), ("name", "./../index.html"),
            ("name", "././index.html"), ("name", "./.gitkeep"), ("name", "./.secret"),
            ("type", tarfile.SYMTYPE), ("type", tarfile.LNKTYPE),
            ("type", tarfile.FIFOTYPE), ("mode", 0o4777)
        ]:
            with self.subTest(field=field, value=value), self.assertRaises(ValueError):
                contents(specimen(mutate))
        with self.assertRaises(ValueError):
            contents(specimen()+b"unexpected")

    def test_upload_visibility(self):
        import subprocess
        from unittest.mock import patch

        env = dict(self.env, ARTIFACT_ID="123")
        empty = b'{"total_count":0,"artifacts":[]}'
        listed = b'{"total_count":1,"artifacts":[{"id":123}]}'
        missing = subprocess.CalledProcessError(1, "gh", stderr=b"HTTP 404")
        denied = subprocess.CalledProcessError(1, "gh", stderr=b"HTTP 403")
        with patch("pages.time.sleep"), patch("pages.api") as api:
            api.side_effect = [empty, listed, missing, listed, b"zip"]
            self.assertEqual(uploaded(env)[1], b"zip")
            self.assertEqual([x.args[0] for x in api.call_args_list if "zip" in x.args[0]],
                             ["actions/artifacts/123/zip"] * 2)
            api.side_effect = [empty] * 4
            with self.assertRaisesRegex(ValueError, "unavailable"):
                uploaded(env)
            api.side_effect = [listed, denied]
            with self.assertRaises(subprocess.CalledProcessError):
                uploaded(env)
            api.side_effect = [listed.replace(b"123", b"456")]
            with self.assertRaisesRegex(ValueError, "Unexpected upload"):
                uploaded(env)

    def test_artifact(self):
        raw = specimen()
        stream = io.BytesIO()
        with zipfile.ZipFile(stream, "w") as archive:
            archive.writestr("artifact.tar", raw)
        data = stream.getvalue()
        env = dict(self.env, ARTIFACT_ID="123")
        item = dict(id=123, name="pages-11-1-" + "a"*40, digest="sha256:"+sha(data),
                    expired=False, workflow_run=dict(head_sha="a"*40, id=11))
        listing = dict(total_count=1, artifacts=[item])
        self.assertEqual(select(env, listing, data, raw)["content"], BASELINE)
        with self.assertRaisesRegex(ValueError, "Wrong tar"):
            select(env, listing, data, raw+b"x")
        for key, value in [("id", 1), ("expired", True), ("name", "replacement"),
                           ("digest", "wrong"), ("workflow_run", dict(head_sha="a"*40, id=12)),
                           ("workflow_run", dict(head_sha="other", id=11))]:
            bad = deepcopy(listing)
            bad["artifacts"][0][key] = value
            with self.subTest(key=key), self.assertRaises(ValueError):
                select(env, bad, data, raw)
        for items in [[], [item, item]]:
            with self.assertRaises(ValueError):
                select(env, dict(artifacts=items, total_count=len(items)), data, raw)
        for key in ["ARTIFACT_ID", "GITHUB_RUN_ATTEMPT"]:
            with self.assertRaises(ValueError):
                select(dict(env, **{key:"2"}), listing, data, raw)
        with self.assertRaises(ValueError):
            select(env, listing, data + b"x", raw)
        with self.assertRaises(ValueError):
            contents(raw.replace(b"DOCTYPE", b"CHANGED").replace(b"doctype", b"changed"))
        with self.assertRaises(ValueError):
            manifest({"index.html": b"changed"})
        with tempfile.TemporaryDirectory() as root:
            (Path(root)/"link").symlink_to("missing")
            with self.assertRaisesRegex(ValueError, "Symlink"):
                check_dist(Path(root))


if __name__ == "__main__":
    unittest.main()
