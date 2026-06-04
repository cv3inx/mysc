const handler = async function (m, { conn, text }) {
  let who;
  if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text;
  else who = m.chat;
  if (!who) throw `tag orangnya!`;
  if (!Config.owner.includes(who.split`@`[0])) throw "dia bukan owner !";
  let index = Config.owner.indexOf(who.split`@`[0]);
  Config.owner.splice(index, 1);
  conn.reply(m.chat, `@${who.split`@`[0]} sekarang bukan owner lagi !`, m, {
    contextInfo: {
      mentionedJid: [who],
    },
  });
};
export default {
  command: /^(del|hapus|-)owner$/i,
  category: ["owner"],
  isOwner: true,
  help: ["delowner [@user]"],
  handler,
};
