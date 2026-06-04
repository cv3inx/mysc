import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text)
    throw `Masukkan URL Pastebin!\n\n*Contoh:* ${usedPrefix + command} https://pastebin.com/eQLV4GfE`;
  try {
    await m.reply(Config.wait);
    let res = await fetch(
      api.url("/download/pastebin", {
        url: text,
      })
    );
    let json = await res.json();
    if (!json.status) throw "❌ Gagal mengambil data dari Pastebin!";
    await m.reply(`📄 *Hasil Pastebin:*\n\n${json.result}`);
  } catch (e) {
    console.error(e);
    throw "❌ Terjadi kesalahan saat mengambil data dari Pastebin!";
  }
};
export default {
  command: ["pastebindl", "pastebin"],
  category: ["downloader"],
  limit: true,
  help: ["pastebindl", "pastebin"].map((a) => a + " <url>"),
  handler,
};
