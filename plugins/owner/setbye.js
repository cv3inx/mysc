const handler = async function (m, { conn, text, isROwner, isOwner }) {
  if (text) {
    if (isROwner) global.conn.bye = text;
    else if (isOwner) conn.bye = text;
    global.db.data.chats[m.chat].sBye = text;
    m.reply("Bye berhasil diatur\n@user (Mention)");
  } else throw "Teksnya mana?";
};
export default {
  command: /^setbye$/i,
  category: ["owner", "group"],
  isBotAdmin: true,
  help: ["setbye <teks>"],
  handler,
};
