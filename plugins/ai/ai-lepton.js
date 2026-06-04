import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `Masukkan pertanyaan!\n\n*Contoh:* Siapa presiden Indonesia? `;
  try {
    await m.reply(Config.wait);
    let res = await (
      await fetch(
        api.url("/search/lepton-ai", {
          text: text,
        })
      )
    ).json();
    await m.reply(res.result.result);
  } catch (err) {
    console.error(err);
    throw Config.eror;
  }
};
export default {
  command: ["lepton"],
  category: ["ai"],
  limit: true,
  isPremium: false,
  help: ["lepton"],
  handler,
};
