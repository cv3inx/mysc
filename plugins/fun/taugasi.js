import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  let res = await fetch(api.url("/random/taugasih")).then((result) => result.json());
  conn.reply(m.chat, `“${res.taugasih}”`, m);
};
export default {
  command: /^(taugasih)$/i,
  category: ["fun"],
  limit: true,
  isAdmin: false,
  fail: null,
  help: ["taugasih"],
  handler,
};
