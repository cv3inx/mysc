const handler = async function (m, { conn, text }) {
  let [l, r] = text.split`|`;
  if (!l) l = "";
  if (!r) r = "";
  conn.reply(m.chat, l + readMore + r, m);
};
export default {
  command: /^(spoiler|hidetext|readmore|selengkapnya)$/i,
  category: ["tools"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["readmore"].map((v) => v + " <teks>|<teks>"),
  handler,
};
const more = String.fromCharCode(8206);
const readMore = more.repeat(4001);
