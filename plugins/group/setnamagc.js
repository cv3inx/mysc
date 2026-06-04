const handler = async function (m, { conn, args, usedPrefix, command }) {
  if (!args.length) {
    return m.reply(`Mana nama grub nya? Contoh: *${usedPrefix + command}* grub himpunan ngawi`);
  }
  try {
    await conn.groupUpdateSubject(m.chat, args.join(" "));
    m.reply("Sukses mengubah nama grup!");
  } catch (err) {
    m.reply("Gagal mengubah nama grup. Pastikan bot memiliki izin Admin.");
    console.error(err);
  }
};
export default {
  command: /^setnamagc$/i,
  category: ["group"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: true,
  isAdmin: true,
  isGroup: true,
  isPrivate: false,
  register: false,
  help: ["setnamagc"],
  handler,
};
