#!/usr/bin/env node
/*
 * Cosmetic tidy for event plugins left with the ESM-migration holder pattern:
 *
 *   const __default_48 = { before };
 *   export default __default_48;
 *   export { before };
 *
 * ->  export default { before };   (drop the holder const + redundant re-export)
 *
 * Behavior is identical — these objects (with before/all, no `handler`) pass
 * through the loader adapter unchanged. The named `export { before }` is unused
 * by any importer, so it's removed.
 */
const fs = require("fs");
const parser = require("@babel/parser");
const traverseMod = require("@babel/traverse");
const generateMod = require("@babel/generator");
const t = require("@babel/types");
const traverse = traverseMod.default || traverseMod;
const generate = generateMod.default || generateMod;

function transform(code) {
  const ast = parser.parse(code, { sourceType: "module", allowReturnOutsideFunction: true, plugins: ["jsx"] });
  const body = ast.program.body;

  // find `export default <ident>` where ident is `__default_NN`
  const expIdx = body.findIndex(
    (n) => t.isExportDefaultDeclaration(n) && t.isIdentifier(n.declaration) && /^__default_\d+$/.test(n.declaration.name)
  );
  if (expIdx === -1) return null;
  const holder = body[expIdx].declaration.name;

  // find `const __default_NN = { ... }`
  let declIdx = -1, objExpr = null;
  for (let i = 0; i < body.length; i++) {
    const n = body[i];
    if (t.isVariableDeclaration(n) && n.declarations.length === 1) {
      const d = n.declarations[0];
      if (t.isIdentifier(d.id, { name: holder }) && t.isObjectExpression(d.init)) {
        declIdx = i;
        objExpr = d.init;
      }
    }
  }
  if (declIdx === -1) return null;

  // inline the object into `export default { ... }`, drop the holder const and
  // any `export { ... }` that only re-exports the holder's keys.
  const keys = new Set(
    objExpr.properties
      .filter((p) => (t.isObjectProperty(p) || t.isObjectMethod(p)) && t.isIdentifier(p.key))
      .map((p) => p.key.name)
  );

  const newBody = [];
  for (let i = 0; i < body.length; i++) {
    if (i === declIdx) continue; // drop holder const
    if (i === expIdx) {
      newBody.push(t.exportDefaultDeclaration(objExpr));
      continue;
    }
    const n = body[i];
    // drop `export { before };` that only re-exports holder keys
    if (t.isExportNamedDeclaration(n) && !n.declaration && !n.source && n.specifiers.length) {
      const allHolderKeys = n.specifiers.every(
        (s) => t.isExportSpecifier(s) && keys.has(s.local.name)
      );
      if (allHolderKeys) continue;
    }
    // drop `export const before = __default_NN.before;` re-export declarations
    if (
      t.isExportNamedDeclaration(n) &&
      t.isVariableDeclaration(n.declaration) &&
      n.declaration.declarations.every(
        (d) =>
          t.isMemberExpression(d.init) &&
          t.isIdentifier(d.init.object, { name: holder })
      )
    ) {
      continue;
    }
    newBody.push(n);
  }
  ast.program.body = newBody;
  return generate(ast, { jsescOption: { minimal: true }, retainLines: false }, code).code;
}

const files = process.argv.slice(2);
let ok = 0, skip = 0, fail = 0;
for (const file of files) {
  try {
    const out = transform(fs.readFileSync(file, "utf8"));
    if (out == null) { skip++; continue; }
    fs.writeFileSync(file, out);
    ok++;
  } catch (e) {
    fail++;
    console.error(`FAIL ${file}: ${e.message}`);
  }
}
console.error(`tidyevent codemod: transformed=${ok} skipped=${skip} failed=${fail}`);
