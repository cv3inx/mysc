const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text) throw `Harap masukkan text!\n\ncontoh:\n${usedPrefix + command} Haruno`;
  conn.reply(m.chat, text, null);
};
export default {
  command: /^(say)$/i,
  category: ["tools"],
  help: ["say <teks>"],
  handler,
};
