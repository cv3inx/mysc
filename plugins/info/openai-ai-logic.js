import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `Masukkan pertanyaan!\n\n*Contoh:* Siapa Kamu? `;
  //Set Logic Disini
  let logic =
    "Hai Saya Adalah BetaBotz-Md Bot Whatsapp Yang Dikembangkan Oleh Lann,Saya Bernama Betabotz-Md,Saya Dibuat Oleh Lann Dengan Penuh Kesempurnaan Yang Tiada Taraa,Jika Kamu Ingin Mencari Tau Lebih Dalam Tentang Ownerku Visit https://api.betabotz.org";
  await m.reply(Config.wait);
  var js = await fetch(
    api.url("/search/openai-logic", {
      text: text,
      logic: logic,
    })
  );
  var json = await js.json();
  try {
    await m.reply(json.message);
  } catch (err) {
    m.reply(`${Config.eror}`);
  }
};
export default {
  command: ["ai2", "openai2", "chatgpt2"],
  category: ["info"],
  isPremium: false,
  help: ["ai2", "openai2", "chatgpt2"],
  handler,
};
