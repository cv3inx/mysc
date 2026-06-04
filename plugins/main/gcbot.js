const handler = async function (m, { conn }) {
  conn.reply(m.chat, Config.gc, m);
};
export default {
  command: /^(gcbot)$/i,
  category: ["main"],
  help: ["gcbot"],
  handler,
};
