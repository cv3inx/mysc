import fs from "fs";
import path from "path";
import { fileURLToPath as __f2p } from "url";
import { dirname as __dn } from "path";
const __filename = __f2p(import.meta.url);
const __dirname = __dn(__filename);
const handler = async function (m, { usedPrefix, command, text }) {
  if (!text) throw `where is the text?\n\nexempel: ${usedPrefix + command} menu`;
  const filename = path.join(__dirname, `./${text}${!/\.js$/i.test(text) ? ".js" : ""}`);
  const listPlugins = fs.readdirSync(path.join(__dirname)).map((v) => v.replace(/\.js/, ""));
  if (!fs.existsSync(filename))
    return m.reply(
      `
'${filename}' not found!
${listPlugins
  .map((v) => v)
  .join("\n")
  .trim()}
`.trim()
    );
  m.reply(fs.readFileSync(filename, "utf8"));
};
export default {
  command: /^(getplugin|get ?plugin|gp)$/i,
  category: ["owner"],
  isROwner: true,
  help: ["getplugin"].map((v) => v + " [filename]"),
  handler,
};
