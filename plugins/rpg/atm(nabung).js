const moneyplus = 1;
const handler = async function (m, { conn, command, args }) {
  let count = command.replace(/^atm/i, "");
  count = count
    ? /all/i.test(count)
      ? Math.floor(global.db.data.users[m.sender].money / moneyplus)
      : parseInt(count)
    : args[0]
      ? parseInt(args[0])
      : 1;
  count = Math.max(1, count);
  if (global.db.data.users[m.sender].money >= moneyplus * count) {
    global.db.data.users[m.sender].money -= moneyplus * count;
    global.db.data.users[m.sender].bank += count;
    conn.reply(m.chat, `🚩 -${moneyplus * count} Money\n+ ${count} ATM`, m);
  } else conn.reply(m.chat, `🚩 Money not enough to save ${count} ATM`, m);
};
export default {
  command: /^(atm([0-9]+)|atm|atmall)$/i,
  category: ["rpg"],
  limit: true,
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  rpg: true,
  exp: 0,
  fail: null,
  help: ["atm *<amount>*", "atmall"],
  handler,
};
