const handler = async function (m, { conn, text }) {
  conn.reply(
    m.chat,
    `Kayaknya ${Math.floor(Math.random() * 100)} ${pickRandom(["detik", "menit", "jam", "hari", "minggu", "bulan", "tahun", "abad"])} lagi ...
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
  command: /^kapan(kah)?$/i,
  category: ["kerang"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  customPrefix: /(\?$)/,
  help: ["", "kah"].map((v) => "kapan" + v + " <text>?"),
  handler,
};
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}
