import fetch from "node-fetch";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text)
    throw `Masukkan kisah nabi yang ingin kamu cari!\n\ncontoh: ${usedPrefix + command} ISA`;
  try {
    await m.reply(Config.wait);
    let res = await fetch(
      api.url("/muslim/kisahnabi", {
        nabi: text,
      })
    );
    let json = await res.json();
    global.anu = [
      `―-KISAH NABI-―\n\nNama: ${json.result.name}\n\nKelaharian: ${json.result.kelahiran}\n\nWafat usia: ${json.result.wafat_usia}\n\nSinggah: ${json.result.singgah}\n\nkisah: ${json.result.kisah}`,
    ];
    conn.reply(m.chat, `${global.anu}`);
  } catch (e) {
    throw `Internal server eror!\n\nulangi lagi perintah dengan kisah lain!`;
  }
};
export default {
  command: /^(kisahnabi)$/i,
  category: ["islamic"],
  isGroup: true,
  help: ["kisahnabi"],
  handler,
};
function pickRandom(list) {
  return list[Math.floor(list.length * Math.random())];
}

//danaputra133
