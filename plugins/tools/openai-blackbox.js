import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `Masukkan pertanyaan!\n\n*Contoh:* buatkan saya code express.js`;
  try {
    await m.reply(Config.wait);
    var apii = await fetch(
      api.url("/search/blackbox-chat", {
        text: text,
      })
    );
    var res = await apii.json();
    await m.reply(res.message);
  } catch (err) {
    console.error(err);
    throw "Terjadi kesalahan dalam menjawab pertanyaan";
  }
};
export default {
  command: ["blackbox", "blackboxai", "aicoding"],
  category: ["tools"],
  isPremium: false,
  help: ["blackbox", "blackboxai", "aicoding"],
  handler,
};
