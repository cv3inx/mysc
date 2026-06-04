import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  const res = await fetch(api.url("/random/bijak")).then((result) => result.json());
  let anu = `─────〔 *Kata Bijak* 〕─────

${res.result}
`;
  m.reply(anu);
};
export default {
  command: /^(katabijak)$/i,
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
  help: ["katabijak"],
  handler,
};
