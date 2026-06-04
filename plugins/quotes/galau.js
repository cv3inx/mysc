import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  const res = await fetch(api.url("/random/katasenja")).then((result) => result.json());
  let anu = `─────〔 *Galau* 〕─────

${res.senja}
`;
  m.reply(anu);
};
export default {
  command: /^(galau)$/i,
  category: ["quotes"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  register: false,
  fail: null,
  help: ["galau"],
  handler,
};
