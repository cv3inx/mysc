const handler = async function (m, { conn }) {
  let q = m.quoted ? m.quoted : m;
  try {
    let media = await q.download?.();
    await conn.sendFile(m.chat, media, null, "", m);
  } catch (e) {
    m.reply("Media gagal dimuat!");
  }
};
export default {
  command: ["readviewonce", "read", "rvo", "liat", "readvo"],
  category: ["tools"],
  isPremium: false,
  register: false,
  fail: null,
  help: ["readviewonce"],
  handler,
};
