const handler = async function (m, { conn, command, text }) {
  if (!text) throw `Siapa Yang *${command.replace("how", "").toUpperCase()}*`;
  conn.reply(
    m.chat,
    `
${command} *${text}*
*${text}* is *${Math.floor(Math.random() * 101)}*% ${command.replace("how", "").toUpperCase()}
`.trim(),
    m,
    m.phoneNumber
      ? {
          contextInfo: {
            mentionedJid: m.phoneNumber,
          },
        }
      : {}
  );
};
export default {
  command: /^how(gay|pintar|cantik|ganteng|gabut|gila|lesbi|stress?|bucin|jones|sadboy)/i,
  category: ["kerang"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: [
    "gay",
    "pintar",
    "cantik",
    "ganteng",
    "gabut",
    "gila",
    "lesbi",
    "stress",
    "bucin",
    "jones",
    "sadboy",
  ].map((v) => "how" + v + " siapa?"),
  handler,
};
