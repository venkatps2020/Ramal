// A short fingerprint of the source tree: changes whenever anything under src/ or package.json changes.
// Used by next.config.ts (shown in the footer, embedded in the page) and scripts/check-installed.mjs (is Ramal.app current?).
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
export function sourceHash() {
  const h = createHash("sha1");
  for (const f of [...walk(path.join(ROOT, "src")), path.join(ROOT, "package.json")]) {
    h.update(path.relative(ROOT, f));
    h.update(fs.readFileSync(f));
  }
  return h.digest("hex").slice(0, 8);
}
export function gitShort() {
  try {
    return execSync("git rev-parse --short HEAD", { cwd: ROOT, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "nogit";
  }
}
export const buildLabel = () => `${gitShort()}-${sourceHash()}`;
