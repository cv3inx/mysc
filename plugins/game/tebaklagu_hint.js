const handler = async function (m, { conn }) {
  conn.tebaklagu = conn.tebaklagu ? conn.tebaklagu : {};
  let id = m.chat;
  if (!(id in conn.tebaklagu)) throw false;
  let json = conn.tebaklagu[id][1];
  conn.reply(m.chat, "```" + json.judul.replace(/[AIUEOaiueo]/gi, "_") + "```", m);
};
export default {
  command: /^lag$/i,
  limit: true,
  handler,
};
