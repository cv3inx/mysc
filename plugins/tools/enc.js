import JavaScriptObfuscator from "javascript-obfuscator";
const handler = async function (m, { conn, text }) {
  if (!text) throw `[!] Masukan textnya`;
  let res = JavaScriptObfuscator.obfuscate(text);
  conn.reply(m.chat, res.getObfuscatedCode(), m);
};
export default {
  command: /^enc$/i,
  category: ["tools"],
  help: ["enc"],
  handler,
};
