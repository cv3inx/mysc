const handler = async function (m, { conn, text }) {
  let chats = Object.keys(await conn.chats);
  conn.reply(m.chat, `_Mengirim pesan broadcast ke ${chats.length} chat_`, m);
  for (let id of chats) {
    await sleep(3000);
    conn.sendMessage(
      id,
      {
        image: {
          url: "https://telegra.ph/file/aa76cce9a61dc6f91f55a.jpg",
        },
        caption: text.trim(),
        mentions: [m.sender],
      },
      {
        quoted: m,
      }
    );
  }
  m.reply("Broadcast selesai");
};
export default {
  command: /^(broadcast|bc)$/i,
  category: ["owner"],
  isPremium: false,
  isOwner: true,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["broadcast", "bc"].map((v) => v + " <teks>"),
  handler,
};
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
