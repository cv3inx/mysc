#!/usr/bin/env node
/*
 * Remove deprecated externalAdReply usage. WhatsApp deprecated the
 * externalAdReply preview card; these calls should just send plain text/media.
 *
 * Transforms object literals like:
 *   { text: "...", contextInfo: { externalAdReply: { ... } } }
 *     -> { text: "..." }
 *
 * Rules (conservative):
 *   - only removes a `contextInfo` property whose value is an object whose
 *     ONLY meaningful key is `externalAdReply`. If contextInfo also has other
 *     keys (e.g. mentionedJid), strip just externalAdReply and keep the rest.
 *   - if removing externalAdReply leaves contextInfo empty, drop contextInfo too.
 *   - never touches anything else.
 */
const fs = require("fs");
const parser = require("@babel/parser");
const traverseMod = require("@babel/traverse");
const generateMod = require("@babel/generator");
const t = require("@babel/types");
const traverse = traverseMod.default || traverseMod;
const generate = generateMod.default || generateMod;

const isKey = (prop, name) =>
  (t.isObjectProperty(prop) || t.isObjectMethod(prop)) &&
  !prop.computed &&
  ((t.isIdentifier(prop.key) && prop.key.name === name) ||
    (t.isStringLiteral(prop.key) && prop.key.value === name));

function transform(code) {
  const ast = parser.parse(code, { sourceType: "module", allowReturnOutsideFunction: true, plugins: ["jsx"] });
  let changed = false;

  traverse(ast, {
    ObjectProperty(path) {
      if (!isKey(path.node, "contextInfo")) return;
      const val = path.node.value;
      if (!t.isObjectExpression(val)) return;

      const hasAdReply = val.properties.some((p) => isKey(p, "externalAdReply"));
      if (!hasAdReply) return;

      // drop the externalAdReply property
      val.properties = val.properties.filter((p) => !isKey(p, "externalAdReply"));
      changed = true;

      // if contextInfo is now empty, remove the whole contextInfo property
      if (val.properties.length === 0) path.remove();
    },
  });

  if (!changed) return null;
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
console.error(`noadreply codemod: transformed=${ok} skipped=${skip} failed=${fail}`);
