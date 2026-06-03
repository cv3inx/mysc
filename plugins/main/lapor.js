let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text)
    return m.reply(
      `*CARA KIRIM BUKTI*\n\n- Screenshot error fitur nya, harus jelas!\n\n- Kirim/Reply gambar screenshotannya dengan caption *${usedPrefix}${command} error fitur nya minn*\n\n`
    );
  let q = m.quoted ? m.quoted : m;
  let mime = (q.msg || q).mimetype || q.mediaType || "";
  if (/^image/.test(mime) && !/webp/.test(mime)) {
    if (text.length < 5) throw `teks terlalu pendek. kirim yang benar!`;
    if (text.length > 100) throw `teks terlalu panjang, maksimal 100 karakter!`;
    let img = await q.download();
    let teks = `*PESAN ERROR!*\n\nDari : *@${m.sender.split`@`[0]}*\n\nPESAN : ${text}\n`;
    conn.sendMessage(global.groupLapor, {
      image: img,
      caption: teks,
      contextInfo: {
        mentionedJid: [m.sender, ...global.owner.map((v) => v + "@s.whatsapp.net")],
      },
    });
    m.reply(`Pesan terkirim ke owner!\n\n mohon tunggu ya :D`);
  } else {
    m.reply(
      `*Reply atau Kirim gambar screenshot error nya dengan caption* \`${usedPrefix}fitur, error nya apa\``
    );
  }
};
handler.help = ["lapor", "laporowner"].map((v) => v + " <teks>");
handler.category = ["main"];
handler.command = /^(lapor|laporowner)$/i;
export default handler;
