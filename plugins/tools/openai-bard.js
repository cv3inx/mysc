import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `Masukkan pertanyaan!\n\n*Contoh:* Siapa presiden Indonesia? `;
  try {
    await m.reply(Config.wait);
    var apii = await fetch(
      api.url("/search/bard-ai", {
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
  command: ["bard", "bardai"],
  category: ["tools"],
  isPremium: false,
  help: ["bard", "bardai"],
  handler,
};
