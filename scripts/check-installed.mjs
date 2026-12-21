// Is /Applications/Ramal.app built from the current source? Run: npm run check:installed
import { execSync } from "node:child_process";
import { sourceHash, gitShort } from "./build-id.mjs";

const hash = sourceHash();
const app = process.argv[2] ?? "/Applications/Ramal.app";
let found = false;
try {
  execSync(`grep -rl "ramal-build:${hash}" "${app}" 2>/dev/null | head -1`, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() && (found = true);
} catch {
  /* not found */
}
console.log(`Source ${gitShort()}-${hash}`);
if (found) console.log(`OK: ${app} was built from this source.`);
else {
  console.log(`STALE: ${app} does not contain build ${hash}. Run: npm run electron:install`);
  process.exitCode = 1;
}
