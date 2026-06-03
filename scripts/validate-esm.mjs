// Import every migrated file and classify failures.
// Real migration bugs surface as SyntaxError (duplicate binding, bad export,
// import resolution of a LOCAL file). Missing npm packages or runtime throws
// from top-level code are benign for this check.
import { readdirSync, statSync } from "fs";
import { join } from "path";
import { pathToFileURL } from "url";

const roots = ["plugins", "lib", "src"];
const skip = new Set(["lib/simple.js", "lib/jadibot.js"]);

function walk(dir) {
  const out = [];
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    let st;
    try {
      st = statSync(p);
    } catch {
      continue;
    }
    if (st.isDirectory()) out.push(...walk(p));
    else if (e.endsWith(".js") && !skip.has(p)) out.push(p);
  }
  return out;
}

const files = roots.flatMap(walk);
const real = [],
  benign = [];
for (const f of files) {
  try {
    await import(pathToFileURL(join(process.cwd(), f)).href);
  } catch (e) {
    const msg = e.message || String(e);
    const isSyntax = e instanceof SyntaxError;
    // import resolution failures for npm deps are benign; for ./ or ../ they're real
    const cannotFindLocal = /Cannot find (module|package) '(\.|\/)/.test(msg);
    const cannotFindDep =
      /Cannot find (module|package) '[^.\/]/.test(msg) || /ERR_MODULE_NOT_FOUND/.test(e.code || "");
    if (isSyntax || cannotFindLocal) real.push([f, msg.split("\n")[0]]);
    else benign.push([f, (e.code || msg).split("\n")[0]]);
  }
}
console.log(
  `\nTotal: ${files.length} | clean-or-benign: ${files.length - real.length} | REAL ERRORS: ${real.length}`
);
if (real.length) {
  console.log("\n=== REAL MIGRATION ERRORS ===");
  for (const [f, m] of real) console.log(`  ${f}\n    ${m}`);
}
// sample benign reasons
const reasons = {};
for (const [, m] of benign) reasons[m] = (reasons[m] || 0) + 1;
console.log("\n=== benign failure reasons (top) ===");
Object.entries(reasons)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 12)
  .forEach(([r, c]) => console.log(`  ${c}x  ${r}`));
