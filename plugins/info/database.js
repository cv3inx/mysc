const handler = async function (m) {
  let totalreg = Object.keys(global.db.data.users).length;
  let rtotalreg = Object.values(global.db.data.users).filter(
    (user) => user.registered == true
  ).length;
  m.reply(`*Jumlah database saat ini ${totalreg} user*`);
};
export default {
  command: /^(database|jumlahdatabase|user)$/i,
  category: ["info"],
  help: ["database", "user"],
  handler,
};
