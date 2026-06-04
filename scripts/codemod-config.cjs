#!/usr/bin/env node
/*
 * Scope-aware codemod: migrate the bot's old bare/global config values to the
 * new global.Config object.
 *
 *   global.lann          -> Config.lann
 *   lann (free variable) -> Config.lann
 *   global.wait          -> Config.wait
 *   wait (free variable) -> Config.wait
 *
 * A bare identifier is ONLY rewritten when it is a *free* reference (not a
 * local let/const/var, not a function parameter, not an import binding, not an
 * object-literal key, not a property access like `x.wait`). This is what makes
 * it safe despite many plugins using `wait`, `author`, `wm`, etc. as locals.
 *
 * `Config` itself is a global (set in config.js), so we reference it bare.
 */
const fs = require("fs");
const parser = require("@babel/parser");
const traverseMod = require("@babel/traverse");
const generateMod = require("@babel/generator");
const t = require("@babel/types");
const traverse = traverseMod.default || traverseMod;
const generate = generateMod.default || generateMod;

// Config keys that used to be bare globals. (APIs/APIKeys handled too.)
const KEYS = new Set([
  "owner", "mods", "prems", "botNumber", "nameowner", "numberowner", "mail",
  "gc", "instagram", "wm", "wait", "eror", "qris", "thumb", "packname",
  "author", "maxwarn", "groupLapor", "autobio", "antiporn", "spam", "gcspam",
  "prefix", "lann", "aksesKey", "APIs", "APIKeys",
]);

function transform(code) {
  const ast = parser.parse(code, {
    sourceType: "module",
    allowReturnOutsideFunction: true,
    plugins: ["jsx"],
  });

  let changed = false;
  const configMember = (key) => t.memberExpression(t.identifier("Config"), t.identifier(key));

  traverse(ast, {
    // global.X  ->  Config.X   (and global['X'])
    MemberExpression(p) {
      const { node } = p;
      if (!t.isIdentifier(node.object, { name: "global" })) return;
      let key = null;
      if (!node.computed && t.isIdentifier(node.property)) key = node.property.name;
      else if (node.computed && t.isStringLiteral(node.property)) key = node.property.value;
      if (key && KEYS.has(key)) {
        p.replaceWith(configMember(key));
        changed = true;
      }
    },

    // bare free identifier  X  ->  Config.X
    Identifier(p) {
      const name = p.node.name;
      if (!KEYS.has(name)) return;
      if (!isReferencedValue(p)) return; // skip keys, declarations, params, etc.
      if (p.scope.hasBinding(name)) return; // local var / param / import shadows the global
      p.replaceWith(configMember(name));
      p.skip();
      changed = true;
    },
  });

  if (!changed) return null;
  return generate(ast, { retainLines: false, jsescOption: { minimal: true } }, code).code;
}

// True only when this identifier is a value-reference we may rewrite.
function isReferencedValue(p) {
  const { parent, parentPath } = p;
  // object/class property KEY (not computed): { wait: 1 }, obj.wait, #wait
  if (
    (t.isObjectProperty(parent) || t.isObjectMethod(parent) || t.isClassProperty(parent) || t.isClassMethod(parent)) &&
    parent.key === p.node && !parent.computed
  ) return false;
  // member access property: foo.wait  (but foo[wait] computed IS a reference)
  if (t.isMemberExpression(parent) && parent.property === p.node && !parent.computed) return false;
  // declarations / bindings
  if (t.isVariableDeclarator(parent) && parent.id === p.node) return false;
  if ((t.isFunctionDeclaration(parent) || t.isFunctionExpression(parent) || t.isArrowFunctionExpression(parent)) &&
      parent.params.includes(p.node)) return false;
  if (t.isFunctionDeclaration(parent) && parent.id === p.node) return false;
  if (t.isClassDeclaration(parent) && parent.id === p.node) return false;
  // import/export specifiers
  if (t.isImportSpecifier(parent) || t.isImportDefaultSpecifier(parent) ||
      t.isImportNamespaceSpecifier(parent) || t.isExportSpecifier(parent)) return false;
  // labels, catch param, rest/assignment-pattern targets
  if (t.isCatchClause(parent) && parent.param === p.node) return false;
  if (t.isLabeledStatement(parent) || t.isBreakStatement(parent) || t.isContinueStatement(parent)) return false;
  // assignment target on the LHS:  wait = ...  (would be writing the global; leave it)
  if (t.isAssignmentExpression(parent) && parent.left === p.node) return false;
  // destructuring targets:  let { wait } = x / [wait] = x
  if (t.isObjectProperty(parent) && parent.value === p.node && p.parentPath.parentPath?.isObjectPattern()) return false;
  if (p.parentPath?.isArrayPattern?.()) return false;
  if (t.isRestElement(parent)) return false;
  // must actually be a referenced identifier per babel
  return p.isReferencedIdentifier();
}

// CLI
const files = process.argv.slice(2);
let ok = 0, skip = 0, fail = 0;
for (const file of files) {
  try {
    const code = fs.readFileSync(file, "utf8");
    const out = transform(code);
    if (out == null) { skip++; continue; }
    fs.writeFileSync(file, out);
    ok++;
  } catch (e) {
    fail++;
    console.error(`FAIL ${file}: ${e.message}`);
  }
}
console.error(`\nconfig codemod: transformed=${ok} skipped=${skip} failed=${fail}`);
