// Wrangler runs this before every upload (see "build" in wrangler.jsonc).
// Cloudflare's Git builds upload the Worker without building it unless the
// dashboard says otherwise, so build it here when it is missing. Local commands
// use npm run cf:build and are left alone.
import { spawnSync } from "node:child_process";
import fs from "node:fs";

if (process.env.WORKERS_CI === "1" && !fs.existsSync(".open-next/worker.js")) {
  const { status } = spawnSync("npm run cf:build", {
    shell: true,
    stdio: "inherit",
  });
  process.exitCode = status ?? 1;
}
