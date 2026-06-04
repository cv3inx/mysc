const handler = async function (m, { conn, args }) {
  let list = Object.entries(global.db.data.users);
  let lim = !args || !args[0] ? 999 : isNumber(args[0]) ? parseInt(args[0]) : 10;
  lim = Math.max(1, lim);
  list.map(([user, data], i) => Number((data.limit = lim)));
  conn.reply(m.chat, `*Limit berhasil direset ${lim} / user*`, m);
};
export default {
  command: /^(resetlimit|risetlimit)$/i,
  category: ["owner"],
  isOwner: true,
  help: ["limit"].map((v) => "reset" + v),
  handler,
};
function isNumber(x = 0) {
  x = parseInt(x);
  return !isNaN(x) && typeof x == "number";
}
