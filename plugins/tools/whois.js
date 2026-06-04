import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `Masukkan Domain!\n\n*Contoh:* betabotz.eu.org`;
  if (text.includes("https://") || text.includes("http://"))
    throw `Tolong masukkan tanpa domain *https/http!*. Contoh: betabotz.eu.org`;
  try {
    const waiting = `_Sedang mencari informasi WHOIS untuk ${text}..._`;
    m.reply(waiting);
    let data = fetch(
      api.url("/webzone/whois", {
        query: text,
      })
    )
      .then((result) => result.json())
      .then((response) => {
        m.reply(response.result);
      })
      .catch((error) => {
        console.error(error);
        m.reply("Terjadi error saat mencari informasi WHOIS, silakan coba lagi nanti");
      });
  } catch (error) {
    console.error(error);
    m.reply("Terjadi error saat mencari informasi WHOIS, silakan coba lagi nanti");
  }
};
export default {
  command: ["whois", "whoislookup"],
  category: ["tools"],
  limit: true,
  isPremium: false,
  help: ["whois", "whoislookup"],
  handler,
};
