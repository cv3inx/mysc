const handler = async function (m, { conn, text }) {
  conn.reply(
    m.chat,
    `${pickRandom(["Yap", "Sepertinya Begitu", "Kayaknya", "Kayaknya nggak", "Nggak", "Nggak mungkin"])}
`.trim(),
    m,
    m.mentionedJid
      ? {
          contextInfo: {
            mentionedJid: m.mentionedJid,
          },
        }
      : {}
  );
};
export default {
  command: /^apakah$/i,
  category: ["kerang"],
  isOwner: false,
  fail: null,
  customPrefix: /(\?$)/,
  help: ["apakah <teks>?"],
  handler,
};
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}
