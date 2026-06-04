// Plugin discovery + loading. Walks the plugins directory and dynamically
// imports every .js file, normalizing each module into the shape the handler
// expects (a command function-with-props, or an event object with before/all).

import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

const isJsFile = (name) => /\.js$/.test(name);

// Recursively collect relative posix-style paths to all .js plugins.
export function walkPlugins(dir, prefix = "") {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...walkPlugins(path.join(dir, entry.name), rel));
    else if (entry.isFile() && isJsFile(entry.name)) out.push(rel);
  }
  return out;
}

// Command plugins default-export a function-with-props; event-only plugins
// expose named exports (before/all/…) with no default. Normalize to the object.
const normalizePlugin = (ns) => (ns && ns.default != null ? ns.default : ns);

/**
 * Import every plugin under `pluginsDir` into a sorted name->module map.
 * Load failures are logged via `logger` and skipped (one bad plugin won't take
 * the whole bot down).
 */
export async function loadPlugins(pluginsDir, logger = console) {
  const plugins = {};
  for (const file of walkPlugins(pluginsDir)) {
    try {
      const ns = await import(pathToFileURL(path.join(pluginsDir, file)).href);
      plugins[file] = normalizePlugin(ns);
    } catch (e) {
      logger.error(e);
    }
  }
  return Object.fromEntries(Object.entries(plugins).sort(([a], [b]) => a.localeCompare(b)));
}
