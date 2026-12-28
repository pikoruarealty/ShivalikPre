// One command for every pre-merge check: `npm run seo:verify`.
// Used by the pull-request workflow, the weekly SEO agent and its workflow.
//
// 1. TypeScript  2. ESLint  3. production build with the live site URL
// 4. SEO audit against a temporary local server  5. private-numbers check
// Stops at the first failure with a non-zero exit code.

import { spawn, spawnSync } from "node:child_process";

const SITE = "https://www.shivalikpresente.com";
const PORT = process.env.SEO_VERIFY_PORT ?? "3210";
const env = { ...process.env, NEXT_PUBLIC_SITE_URL: SITE, NEXT_TELEMETRY_DISABLED: "1" };

function step(label, command, args, extraEnv = {}) {
  console.log(`\n[seo-verify] ${label}`);
  const result = spawnSync(command, args, { stdio: "inherit", env: { ...env, ...extraEnv } });
  if (result.status !== 0) {
    console.error(`[seo-verify] FAIL: ${label}`);
    process.exit(result.status ?? 1);
  }
}

async function waitForServer(url, timeoutMs = 60_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`server did not start on ${url}`);
}

step("typecheck", "npm", ["run", "typecheck"]);
step("lint", "npm", ["run", "lint", "--", "--max-warnings=0"]);
step("build", "npm", ["run", "build"]);

console.log(`\n[seo-verify] seo:audit against a local server on port ${PORT}`);
const server = spawn("npx", ["next", "start", "-p", PORT], { env, stdio: "ignore", detached: true });
let auditStatus = 1;
try {
  await waitForServer(`http://localhost:${PORT}/robots.txt`);
  auditStatus =
    spawnSync("node", ["scripts/audit-seo.mjs", SITE], {
      stdio: "inherit",
      env: { ...env, SEO_AUDIT_FETCH_ORIGIN: `http://localhost:${PORT}` },
    }).status ?? 1;
} catch (error) {
  console.error(`[seo-verify] ${error.message}`);
} finally {
  try {
    process.kill(-server.pid);
  } catch {
    server.kill();
  }
}
if (auditStatus !== 0) {
  console.error("[seo-verify] FAIL: seo:audit");
  process.exit(auditStatus);
}

step("private-numbers check", "node", ["scripts/check-private-numbers.mjs"]);
console.log("\n[seo-verify] PASS: typecheck, lint, build, seo:audit and private-numbers check");
