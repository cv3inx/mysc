const handler = async function (m, { conn, usedPrefix, command }) {
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || "";
  if (/image/.test(mime)) {
    let img = await q.download();
    if (!img) throw "Gambar tidak ditemukan";
    await conn.updateProfilePicture(m.chat, img);
    m.reply("ppbot group berhasil di ganti");
  } else throw `kirim/balas gambar dengan caption *${usedPrefix + command}*`;
};
export default {
  command: /^(setppgc|setppgrup|setppgroup)$/i,
  category: ["adminry"],
  isBotAdmin: true,
  isAdmin: true,
  isGroup: true,
  help: ["setppgc"].map((v) => v + " <caption / reply image>"),
  handler,
};
