import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  let res = await fetch(api.url("/random/bacot")).then((result) => result.json());
  let anu = `
─────〔 *Bacot* 〕─────

${res.hasl}
`;
  conn.reply(m.chat, anu, m);
};
export default {
  command: /^(bacot)$/i,
  category: ["quotes"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["bacot"],
  handler,
};
