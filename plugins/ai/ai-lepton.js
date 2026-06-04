import fetch from "node-fetch";
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `Masukkan pertanyaan!\n\n*Contoh:* Siapa presiden Indonesia? `;
  try {
    await m.reply(Config.wait);
    let res = await (
      await fetch(
        `https://api.betabotz.eu.org/api/search/lepton-ai?apikey=${Config.lann}&text=${text}`
      )
    ).json();
    await m.reply(res.result.result);
  } catch (err) {
    console.error(err);
    throw Config.eror;
  }
};
handler.command = handler.help = ["lepton"];
handler.category = ["ai"];
handler.premium = false;
handler.limit = true;
export default handler;
