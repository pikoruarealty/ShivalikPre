// Tests the waiting part of scripts/seo-live-check.sh with a pretend website and GitHub:
// does it notice when the live website is not on the new version?
//   node scripts/test-seo-live-check.mjs
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const folder = mkdtempSync(join(tmpdir(), "seo-live-"));
process.on("exit", () => rmSync(folder, { recursive: true, force: true }));
const fake = (name, body) => {
  writeFileSync(join(folder, name), `#!/bin/bash\n${body}\n`);
  chmodSync(join(folder, name), 0o755);
};
// A header request gets the pretend version; a page request gets a page with every marker.
fake("curl", `case "$*" in *-fsSI*) [ -z "$DOWN" ] || exit 22; printf 'HTTP/2 200\\r\\n'; [ -z "$VERSION" ] || printf 'x-site-version: %s\\r\\n' "$VERSION" ;; *) echo '<b class="lead-button">tel: G-E99GZNFQ4K $PAGE' ;; esac`);
fake("gh", `echo "$COMPARE"`);
fake("node", `exit "\${AUDIT:-0}"`);

const NEW = "a".repeat(40);
const OTHER = "b".repeat(40);
const check = (env) =>
  spawnSync("bash", ["scripts/seo-live-check.sh", NEW], {
    encoding: "utf8",
    env: { PATH: `${folder}:${process.env.PATH}`, SEO_TRIES: "2", SEO_WAIT_SECONDS: "0", SEO_SETTLE_SECONDS: "0", SEO_RETRY_SECONDS: "0", ...env },
  }).status === 0;

const cases = [
  ["the new version is live", check({ VERSION: NEW }), true],
  ["the old version is still live", check({ VERSION: OTHER, COMPARE: "behind" }), false],
  ["a newer version is live", check({ VERSION: OTHER, COMPARE: "ahead" }), true],
  ["the website does not say its version", check({ VERSION: "" }), false],
  ["the version is unknown", check({ VERSION: "unknown", COMPARE: "ahead" }), false],
  ["the website is down", check({ DOWN: "1", VERSION: NEW }), false],
  ["the new version is live but the audit fails", check({ VERSION: NEW, AUDIT: "1" }), false],
];
const failed = cases.filter(([, got, wanted]) => got !== wanted);
for (const [label, got] of failed) console.error(`FAIL ${label}: ${got ? "passed" : "failed"}`);
console.log(`[test-seo-live-check] ${cases.length - failed.length} of ${cases.length} passed`);
process.exitCode = failed.length ? 1 : 0;
