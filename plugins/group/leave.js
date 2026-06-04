const handler = async function (m, { conn, args, command }) {
  let group = m.chat;
  await m.reply("Bot akan keluar dari group", m.chat);
  await sleep(1000);
  await conn.groupLeave(group);
};
export default {
  command: ["out", "leavegc"],
  category: ["group"],
  isOwner: true,
  help: ["out", "leavegc"],
  handler,
};
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
