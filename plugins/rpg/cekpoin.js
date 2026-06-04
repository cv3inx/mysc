const handler = async function (m) {
  let poin = global.db.data.users[m.sender].poin || 0;
  m.reply(`Poin kamu: ${poin}`);
};
export default {
  command: /^cekpoin$/i,
  category: ["rpg"],
  register: true,
  rpg: true,
  help: ["cekpoin"],
  handler,
};
