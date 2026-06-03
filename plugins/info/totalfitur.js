let handler = async (m, { conn, args, command }) => {
  let totalf = Object.values(global.plugins).filter((v) => v.help && v.tags).length;
  conn.reply(m.chat, `Total Fitur saat ini: ${totalf}`, m);
};
handler.help = ["totalfitur"];
handler.category = ["info"];
handler.command = ["totalfitur"];
export default handler;
