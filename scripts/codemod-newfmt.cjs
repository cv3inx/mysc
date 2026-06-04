#!/usr/bin/env node
/*
 * Convert old-format plugins to the new object format.
 *
 * OLD:
 *   let handler = async (m, { ... }) => { ... };
 *   handler.help = [...]; handler.category = [...]; handler.command = /.../;
 *   handler.owner = true; handler.group = true; ...
 *   export default handler;
 *
 * NEW:
 *   const handler = async function (m, { ... }) { ... };   // keep body, make it a function
 *   export default {
 *     command, category, ... (is* flags),
 *     handler,
 *   };
 *
 * Strategy (low risk): keep the handler function defined at module scope and
 * reference it from the object — the body, helper functions, and imports are
 * untouched. Only the prop assignments + export are rewritten, and gate flags
 * are renamed to the is* convention.
 *
 * Bails (leaves file unchanged) unless it sees the canonical shape:
 *   a top-level `let/const/var handler = <fn>` + `handler.X = …` lines +
 *   `export default handler;`, with NO before/all hook (those stay old-format).
 */
const fs = require("fs");
const parser = require("@babel/parser");
const traverseMod = require("@babel/traverse");
const generateMod = require("@babel/generator");
const t = require("@babel/types");
const traverse = traverseMod.default || traverseMod;
const generate = generateMod.default || generateMod;

// gate prop -> new is* name. Other props keep their name.
const RENAME = {
  owner: "isOwner",
  rowner: "isROwner",
  mods: "isMods",
  group: "isGroup",
  private: "isPrivate",
  admin: "isAdmin",
  botAdmin: "isBotAdmin",
  nsfw: "isNsfw",
  premium: "isPremium",
};
// order new-format fields nicely
const ORDER = [
  "command", "alias", "usage", "description", "category",
  "limit", "isPremium", "isOwner", "isROwner", "isMods",
  "isBotAdmin", "isAdmin", "isGroup", "isPrivate", "isNsfw",
  "register", "rpg", "exp", "level", "fail", "customPrefix", "wait",
];

function transform(code) {
  const ast = parser.parse(code, { sourceType: "module", allowReturnOutsideFunction: true, plugins: ["jsx"] });
  const body = ast.program.body;

  // 1) find `export default handler;` (identifier)
  const expIdx = body.findIndex(
    (n) => t.isExportDefaultDeclaration(n) && t.isIdentifier(n.declaration)
  );
  if (expIdx === -1) return null;
  const handlerName = body[expIdx].declaration.name;

  // 2) find the handler definition. Two shapes:
  //    a) `let/const/var handler = <arrow|function>`  (declNode)
  //    b) `function handler(...) {}`                  (funcDecl, already a fn)
  let declNode = null;
  let funcDecl = null;
  for (const n of body) {
    if (t.isVariableDeclaration(n)) {
      for (const d of n.declarations) {
        if (t.isIdentifier(d.id, { name: handlerName }) && d.init &&
            (t.isArrowFunctionExpression(d.init) || t.isFunctionExpression(d.init))) {
          declNode = { varDecl: n, declarator: d };
        }
      }
    } else if (t.isFunctionDeclaration(n) && t.isIdentifier(n.id, { name: handlerName })) {
      funcDecl = n;
    }
  }
  if (!declNode && !funcDecl) return null;

  // 3) collect `handler.X = <expr>` assignment statements.
  // Handles chained assignments too: `handler.command = handler.help = VALUE`
  // assigns VALUE to BOTH command and help.
  const props = {};
  const propStmts = [];
  let hasHook = false;

  // walk a (possibly chained) assignment whose LHS is handler.<key>; returns
  // the list of handler keys on the chain and the final value, or null.
  const unwrapChain = (expr) => {
    const keys = [];
    let cur = expr;
    while (
      t.isAssignmentExpression(cur, { operator: "=" }) &&
      t.isMemberExpression(cur.left) &&
      t.isIdentifier(cur.left.object, { name: handlerName }) &&
      t.isIdentifier(cur.left.property) &&
      !cur.left.computed
    ) {
      keys.push(cur.left.property.name);
      cur = cur.right;
    }
    return keys.length ? { keys, value: cur } : null;
  };

  const hookKeys = new Set(["before", "all", "after"]);
  for (const n of body) {
    if (!t.isExpressionStatement(n)) continue;
    const chain = unwrapChain(n.expression);
    if (!chain) continue;
    if (chain.keys.some((k) => hookKeys.has(k))) hasHook = true;
    for (const key of chain.keys) props[key] = chain.value; // chained -> all keys share value
    propStmts.push(n);
  }
  if (!Object.keys(props).length) return null; // nothing to convert

  // Is the default-exported `handler` a real command handler, or just the
  // `m => m` event stub? It's a real handler if it has a `command` prop.
  const isRealHandler = "command" in props;

  // 4) for a REAL command handler in `let handler = <arrow>` shape, make it a
  //    function expression so `this` binds to conn (arrows have no this).
  //    For an event-only stub (`let handler = m => m`) we drop the stub decl
  //    entirely and emit only the hook fields, so no `handler` wrapper is added.
  let dropStubDecl = null;
  if (declNode) {
    if (isRealHandler) {
      const fn = declNode.declarator.init;
      let funcExpr;
      if (t.isArrowFunctionExpression(fn)) {
        const bodyNode = t.isBlockStatement(fn.body)
          ? fn.body
          : t.blockStatement([t.returnStatement(fn.body)]);
        funcExpr = t.functionExpression(null, fn.params, bodyNode, false, fn.async);
      } else {
        funcExpr = fn;
      }
      declNode.declarator.init = funcExpr;
      declNode.varDecl.kind = "const";
    } else {
      // event-only stub: remove the `let handler = m => m;` declaration
      dropStubDecl = declNode.varDecl;
    }
  } else if (funcDecl && !isRealHandler) {
    // event-only with `function handler(){}` stub: drop it
    dropStubDecl = funcDecl;
  }

  // 5) build the object expression with renamed + ordered fields + handler ref
  const objProps = [];
  const seen = new Set();
  const pushProp = (newKey, valNode) => {
    if (seen.has(newKey)) return;
    seen.add(newKey);
    objProps.push(t.objectProperty(t.identifier(newKey), valNode));
  };
  // map renamed
  const mapped = {};
  for (const [k, v] of Object.entries(props)) mapped[RENAME[k] || k] = v;
  for (const k of ORDER) if (k in mapped) pushProp(k, mapped[k]);
  // any leftover props not in ORDER (includes before/all/after hooks)
  for (const k of Object.keys(mapped)) if (!seen.has(k)) pushProp(k, mapped[k]);
  // add the handler reference only for real command handlers (event-only
  // plugins expose just their before/all hooks, no handler)
  if (isRealHandler) {
    objProps.push(t.objectProperty(t.identifier("handler"), t.identifier(handlerName), false, true));
  }

  const objExport = t.exportDefaultDeclaration(t.objectExpression(objProps));

  // 6) rewrite body: drop the prop-assignment statements, the event-only stub
  //    decl (if any), and replace the export
  const propSet = new Set(propStmts);
  const newBody = [];
  for (let i = 0; i < body.length; i++) {
    if (propSet.has(body[i])) continue;
    if (dropStubDecl && body[i] === dropStubDecl) continue;
    if (i === expIdx) {
      newBody.push(objExport);
      continue;
    }
    newBody.push(body[i]);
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
console.error(`newfmt codemod: transformed=${ok} skipped=${skip} failed=${fail}`);
