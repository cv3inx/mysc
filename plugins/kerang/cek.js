const handler = async function (m, { conn, usedPrefix, command, text }) {
  let memek = "https://telegra.ph/file/1aa347ff346c2bf5ee181.jpg";
  let anu = `
────〔 *${command}* 〕────

${command.replace("cek", "").toUpperCase()} LEVEL *${Math.floor(Math.random() * 101)}*% 

Seberapapun *${command.replace("cek", "").toUpperCase()}* Mu
Tetap *SYUKURI* itu`;
  m.reply(anu);
};
export default {
  command: /^(gay|pintar|cantik|ganteng|gabut|gila|lesbi|stress?|bucin|jones|sadboy)cek/i,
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
  ].map((v) => v + "cek"),
  handler,
};
