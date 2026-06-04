let war = Config.maxwarn;
const handler = async function (m, { conn, text, args, groupMetadata, usedPrefix, command }) {
  let who;
  if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : false;
  else who = m.chat;
  if (!who)
    throw `✳️ Memberi label atau menyebut seseorang\n\n📌 Contoh : ${usedPrefix + command} @user`;
  if (!(who in global.db.data.users)) throw `✳️ Pengguna hilang dari database saya`;
  let name = await conn.getName(m.sender);
  let warn = global.db.data.users[who].warn;
  if (warn < war) {
    global.db.data.users[who].warn += 1;
    m.reply(
      `
⚠️ *Pengguna yang Diperingatkan* ⚠️

▢ *Pengguna:* @${who.split`@`[0]}
▢ *Memperingatkan:* ${warn + 1}/${war}
▢ *Alasan:* ${text}`,
      null,
      {
        mentions: [who],
      }
    );
  } else if (warn == war) {
    global.db.data.users[who].warn = 0;
    m.reply(`⛔ Pengguna melebihi peringatan *${war}* karena itu akan dihapus`);
    await time(3000);
    await conn.groupParticipantsUpdate(m.chat, [who], "remove");
  }
};
export default {
  command: ["warn"],
  category: ["group"],
  isBotAdmin: true,
  isAdmin: true,
  isGroup: true,
  help: ["warn @user"],
  handler,
};
const time = async (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
