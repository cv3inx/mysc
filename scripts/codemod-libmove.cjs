#!/usr/bin/env node
/*
 * Rewrite relative import/require specifiers after lib/ files are reorganized
 * into subfolders. For every file, each relative specifier is resolved to the
 * target's OLD absolute path; if either the importing file or the target moved,
 * the specifier is recomputed relative to the new locations.
 *
 * Usage: node scripts/codemod-libmove.cjs <moves.json> <file...>
 *   moves.json: { "lib/old.js": "lib/new/old.js", "lib/lowdb": "lib/database/lowdb", ... }
 */
const fs = require("fs");
const path = require("path");

const moves = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const repo = process.cwd();

// Map an OLD repo-relative path to its NEW repo-relative path (handles files
// and any path *inside* a moved directory).
function remap(oldRel) {
  if (moves[oldRel]) return moves[oldRel];
  for (const [from, to] of Object.entries(moves)) {
    if (oldRel === from || oldRel.startsWith(from + "/")) return to + oldRel.slice(from.length);
  }
  return oldRel; // unchanged
}

const SPEC_RE = /((?:from|import|require)\s*\(?\s*)(["'])(\.\.?\/[^"']+)(\2)/g;

function transformFile(file) {
  const oldDir = path.dirname(file); // OLD location of this importer
  const newFile = remap(file);
  const newDir = path.dirname(newFile);
  const code = fs.readFileSync(file, "utf8");
  let changed = false;

  const out = code.replace(SPEC_RE, (m, pre, q, spec, q2) => {
    // resolve the target's OLD absolute repo-relative path
    const targetOldAbs = path.normalize(path.join(oldDir, spec));
    const targetOldRel = path.relative(repo, targetOldAbs);
    const targetNewRel = remap(targetOldRel);

    // if neither this file nor the target moved, leave the specifier alone
    if (targetNewRel === targetOldRel && newDir === oldDir) return m;

    let rel = path.relative(newDir, path.join(repo, targetNewRel));
    if (!rel.startsWith(".")) rel = "./" + rel;
    rel = rel.split(path.sep).join("/"); // posix
    if (rel === spec) return m;
    changed = true;
    return pre + q + rel + q2;
  });

  if (changed) fs.writeFileSync(newFile === file ? file : file, out); // write to old path; git mv happens separately
  return changed;
}

let changed = 0;
for (const f of process.argv.slice(3)) {
  try {
    if (transformFile(f)) changed++;
  } catch (e) {
    console.error(`FAIL ${f}: ${e.message}`);
  }
}
console.error(`libmove: rewrote imports in ${changed} files`);
