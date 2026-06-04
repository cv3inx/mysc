import fetch from "node-fetch";
let handler = async (m, { conn, text, usedPrefix, command }) => {
  // if (!text) throw `Masukkan Nama!\n\ncontoh: ${usedPrefix + command} "dana"`;
  if (!text) throw `Masukkan Nama!\n\ncontoh: ${usedPrefix + command} Budi `;
  try {
    await m.reply(Config.wait);
    let res = await fetch(
      `https://api.betabotz.eu.org/api/primbon/artinama?nama=${text}&apikey=${Config.lann}`
    );
    let json = await res.json();
    let anu = [
      `―-ARTI NAMA-―\n\nNama: ${json.result.message.nama}\n\nArti: ${json.result.message.arti}`,
    ];
    conn.reply(m.chat, `${anu}`);
  } catch (e) {
    throw `Internal server eror!\n\nulangi lagi perintah`;
  }
};
handler.help = ["artinama"];
handler.category = ["fun"];
handler.command = /^(artinama)$/i;
handler.group = true;
export default handler;
