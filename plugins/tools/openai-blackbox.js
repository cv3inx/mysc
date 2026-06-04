import fetch from "node-fetch";
var handler = async (m, { text, usedPrefix, command }) => {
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
handler.command = handler.help = ["blackbox", "blackboxai", "aicoding"];
handler.category = ["tools"];
handler.premium = false;
export default handler;
