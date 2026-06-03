#!/usr/bin/env node
/*
 * AST codemod: CommonJS -> ESM for this WhatsApp-bot codebase.
 *
 * Transforms applied per file:
 *   - require('x')                          -> import _ns from 'x'           (default)
 *   - const X = require('x')                -> import X from 'x'
 *   - const { a, b: c } = require('x')      -> import { a, b as c } from 'x'
 *   - require('x') (bare, side-effect)      -> import 'x'
 *   - require('x').prop / inline require    -> hoisted to a top import + local ref
 *   - module.exports = EXPR                 -> export default EXPR
 *   - module.exports = { a, b, fn(){} }     -> export default {…}  + named re-exports
 *   - module.exports.foo = X / exports.foo  -> export const foo = X  (or `export { foo }`)
 *   - __dirname / __filename                -> injected import.meta shim
 *
 * Output is written in-place. Run with: node scripts/codemod-esm.cjs <file...>
 */
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverseMod = require('@babel/traverse');
const generateMod = require('@babel/generator');
const t = require('@babel/types');
const traverse = traverseMod.default || traverseMod;
const generate = generateMod.default || generateMod;

let uid = 0;
const freshName = (base) => `__${base.replace(/[^A-Za-z0-9_]/g, '_')}_${uid++}`;

// JS reserved words that cannot be used as a `const`/binding name (so they
// can't become `export const <name>`), though they're fine as property keys.
const RESERVED = new Set([
  'break','case','catch','class','const','continue','debugger','default','delete',
  'do','else','export','extends','finally','for','function','if','import','in',
  'instanceof','new','return','super','switch','this','throw','try','typeof',
  'var','void','while','with','yield','enum','await','implements','interface',
  'package','private','protected','public','static','let',
]);

function transform(code, filename) {
  const ast = parser.parse(code, {
    sourceType: 'module', // permissive; accepts CJS too
    allowReturnOutsideFunction: true,
    plugins: ['jsx'],
  });

  const importStmts = [];      // import nodes to prepend
  let usesDirShim = false;
  let changed = false;

  // ---- IMPORTS ----------------------------------------------------------
  // Replace top-level `const X = require()` / destructure, bare require, and
  // hoist inline require() expressions.
  traverse(ast, {
    // const/let/var declarators whose init is a require() call
    VariableDeclaration(pathNode) {
      // only handle when ALL declarators are simple require()s at any scope-top;
      // restrict to Program/Module body for the clean import form.
      if (pathNode.parent.type !== 'Program') return;
      const decls = pathNode.node.declarations;
      const replacements = [];
      let allRequire = true;
      for (const d of decls) {
        const src = requireSource(d.init);
        if (!src) { allRequire = false; break; }
        if (t.isIdentifier(d.id)) {
          replacements.push(t.importDeclaration(
            [t.importDefaultSpecifier(t.identifier(d.id.name))],
            t.stringLiteral(src)));
        } else if (t.isObjectPattern(d.id)) {
          const specs = [];
          let ok = true;
          for (const p of d.id.properties) {
            if (t.isRestElement(p)) { ok = false; break; }
            if (!t.isIdentifier(p.key)) { ok = false; break; }
            const local = t.isIdentifier(p.value) ? p.value : p.key;
            specs.push(t.importSpecifier(t.identifier(local.name), t.identifier(p.key.name)));
          }
          if (!ok) { allRequire = false; break; }
          replacements.push(t.importDeclaration(specs, t.stringLiteral(src)));
        } else { allRequire = false; break; }
      }
      if (allRequire && replacements.length) {
        importStmts.push(...replacements);
        pathNode.remove();
        changed = true;
      }
    },
    // bare side-effect require:  require('x');   and  require('x').prop  inline
    CallExpression(pathNode) {
      const src = requireSource(pathNode.node);
      if (!src) return;
      // bare statement?
      if (pathNode.parent.type === 'ExpressionStatement' &&
          pathNode.parentPath.parent.type === 'Program') {
        importStmts.push(t.importDeclaration([], t.stringLiteral(src)));
        pathNode.parentPath.remove();
        changed = true;
        return;
      }
      // inline require() used as an expression -> hoist to a default import
      const name = freshName('imp_' + path.basename(src));
      importStmts.push(t.importDeclaration(
        [t.importDefaultSpecifier(t.identifier(name))], t.stringLiteral(src)));
      pathNode.replaceWith(t.identifier(name));
      changed = true;
    },
  });

  // ---- EXPORTS ----------------------------------------------------------
  const body = ast.program.body;
  // collect names declared at module top level (for self-reference detection)
  const topLevelNames = new Set();
  for (const s of body) {
    if (t.isVariableDeclaration(s)) for (const d of s.declarations)
      if (t.isIdentifier(d.id)) topLevelNames.add(d.id.name);
    if ((t.isFunctionDeclaration(s) || t.isClassDeclaration(s)) && s.id) topLevelNames.add(s.id.name);
  }
  const namedExportNames = new Set();   // names exported via exports.X =
  let defaultHolder = null;             // holder ident name if module.exports = {…}

  for (let i = 0; i < body.length; i++) {
    const stmt = body[i];
    if (stmt.type !== 'ExpressionStatement') continue;
    const ex = stmt.expression;
    if (ex.type !== 'AssignmentExpression' || ex.operator !== '=') continue;
    const left = ex.left;

    const isModuleExports = t.isMemberExpression(left) &&
      t.isIdentifier(left.object, { name: 'module' }) && t.isIdentifier(left.property, { name: 'exports' });
    const isBareExports = t.isIdentifier(left, { name: 'exports' });

    // module.exports = EXPR  | exports = EXPR
    if (isModuleExports || isBareExports) {
      changed = true;
      if (t.isObjectExpression(ex.right)) {
        // hold in a const so methods can self-reference, then export default + named
        defaultHolder = freshName('default');
        const namedDecls = [];
        for (const p of ex.right.properties) {
          if ((t.isObjectProperty(p) || t.isObjectMethod(p)) && t.isIdentifier(p.key) && !p.computed) {
            const key = p.key.name;
            // reserved words can't be a binding name for a named export; the
            // default-export object still exposes them via property access.
            if (RESERVED.has(key)) continue;
            namedExportNames.add(key);
            // shorthand `{ foo }` or `{ foo: foo }` referencing an existing top-level
            // binding -> `export { foo }` (avoids duplicate-declaration of foo)
            const valIsSameIdent = t.isObjectProperty(p) && t.isIdentifier(p.value) && p.value.name === key;
            if (valIsSameIdent && topLevelNames.has(key)) {
              namedDecls.push(t.exportNamedDeclaration(null,
                [t.exportSpecifier(t.identifier(key), t.identifier(key))]));
            } else if (t.isObjectProperty(p) && t.isIdentifier(p.value) && topLevelNames.has(p.value.name)) {
              // `{ foo: bar }` where bar is top-level -> export { bar as foo }
              namedDecls.push(t.exportNamedDeclaration(null,
                [t.exportSpecifier(t.identifier(p.value.name), t.identifier(key))]));
            } else {
              namedDecls.push(t.exportNamedDeclaration(t.variableDeclaration('const',
                [t.variableDeclarator(t.identifier(key),
                  t.memberExpression(t.identifier(defaultHolder), t.identifier(key)))]), []));
            }
          }
        }
        body.splice(i, 1,
          t.variableDeclaration('const', [t.variableDeclarator(t.identifier(defaultHolder), ex.right)]),
          t.exportDefaultDeclaration(t.identifier(defaultHolder)),
          ...namedDecls);
        i += 1 + namedDecls.length;
      } else {
        body[i] = t.exportDefaultDeclaration(ex.right);
      }
      continue;
    }

    // module.exports.foo = X | exports.foo = X
    const isExportsMember = t.isMemberExpression(left) &&
      ((t.isMemberExpression(left.object) &&
        t.isIdentifier(left.object.object, { name: 'module' }) &&
        t.isIdentifier(left.object.property, { name: 'exports' })) ||
       t.isIdentifier(left.object, { name: 'exports' })) &&
      t.isIdentifier(left.property) && !left.computed;

    if (isExportsMember) {
      const name = left.property.name;
      namedExportNames.add(name);
      // `exports.foo = foo` where foo is already a top-level binding -> `export { foo }`
      if (t.isIdentifier(ex.right) && ex.right.name === name && topLevelNames.has(name)) {
        body[i] = t.exportNamedDeclaration(null, [t.exportSpecifier(t.identifier(name), t.identifier(name))]);
      } else if (t.isIdentifier(ex.right) && topLevelNames.has(ex.right.name)) {
        body[i] = t.exportNamedDeclaration(null, [t.exportSpecifier(t.identifier(ex.right.name), t.identifier(name))]);
      } else {
        body[i] = t.exportNamedDeclaration(
          t.variableDeclaration('const', [t.variableDeclarator(t.identifier(name), ex.right)]), []);
      }
      changed = true;
    }
  }

  // ---- rewrite INTERNAL reads of own exports --------------------------
  // exports.X / module.exports.X used as a value (not an assignment LHS we already handled)
  if (namedExportNames.size || defaultHolder) {
    traverse(ast, {
      MemberExpression(p) {
        const n = p.node;
        if (n.computed) return;
        // skip if this is still the LHS of an assignment (already transformed ones are gone)
        const isExportsObj = t.isIdentifier(n.object, { name: 'exports' });
        const isModuleExportsObj = t.isMemberExpression(n.object) &&
          t.isIdentifier(n.object.object, { name: 'module' }) &&
          t.isIdentifier(n.object.property, { name: 'exports' });
        if (isExportsObj && t.isIdentifier(n.property) && namedExportNames.has(n.property.name)) {
          p.replaceWith(t.identifier(n.property.name));   // exports.foo -> foo
        } else if (isModuleExportsObj && defaultHolder) {
          // module.exports.foo (inside a method) -> __default.foo
          p.node.object = t.identifier(defaultHolder);
        }
      },
      // bare `module.exports` whole-object read -> holder
      AssignmentExpression() {},
    });
  }

  // ---- __dirname / __filename shim -------------------------------------
  traverse(ast, {
    Identifier(p) {
      if ((p.node.name === '__dirname' || p.node.name === '__filename') &&
          !p.parentPath.isMemberExpression({ property: p.node })) {
        usesDirShim = true;
      }
    },
  });

  // detect leftover dynamic require() (non string-literal arg) -> needs createRequire
  let usesDynamicRequire = false;
  traverse(ast, {
    CallExpression(p) {
      if (t.isIdentifier(p.node.callee, { name: 'require' })) usesDynamicRequire = true;
    },
  });

  // prepend imports (and shim) at top of file
  const prelude = [...importStmts];
  if (usesDynamicRequire) {
    prelude.push(...parser.parse(
      "import { createRequire as __cr } from 'module';\n" +
      "const require = __cr(import.meta.url);\n",
      { sourceType: 'module' }).program.body);
    changed = true;
  }
  if (usesDirShim) {
    // import.meta-based shim
    prelude.push(...parser.parse(
      "import { fileURLToPath as __f2p } from 'url';\n" +
      "import { dirname as __dn } from 'path';\n" +
      "const __filename = __f2p(import.meta.url);\n" +
      "const __dirname = __dn(__filename);\n",
      { sourceType: 'module' }).program.body);
    changed = true;
  }
  ast.program.body.unshift(...prelude);

  if (!changed) return null;
  return generate(ast, { retainLines: false, compact: false, jsescOption: { minimal: true } }, code).code;

  function requireSource(node) {
    if (node && node.type === 'CallExpression' &&
        t.isIdentifier(node.callee, { name: 'require' }) &&
        node.arguments.length === 1 && t.isStringLiteral(node.arguments[0])) {
      return node.arguments[0].value;
    }
    return null;
  }
}

// CLI
const files = process.argv.slice(2);
let ok = 0, skip = 0, fail = 0;
for (const file of files) {
  try {
    const code = fs.readFileSync(file, 'utf8');
    const out = transform(code, file);
    if (out == null) { skip++; continue; }
    fs.writeFileSync(file, out);
    ok++;
  } catch (e) {
    fail++;
    console.error(`FAIL ${file}: ${e.message}`);
  }
}
console.error(`\ncodemod done: transformed=${ok} skipped=${skip} failed=${fail}`);
