let handler = async (m, { conn }) => {
  conn.reply(m.chat, Config.gc, m);
};
handler.help = ["gcbot"];
handler.category = ["main"];
handler.command = /^(gcbot)$/i;
export default handler;
