import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  try {
    let res = await fetch(api.url("/random/quotesanime"));
    let json = await res.json();
    if (json.status && json.result && json.result.length > 0) {
      let randomIndex = Math.floor(Math.random() * json.result.length);
      let animeQuote = json.result[randomIndex];
      let cleanQuotes = animeQuote.quotes.replace(/[\n\r\t]/g, " ");
      let replyMessage = `${cleanQuotes}\n\nCharacter: ${animeQuote.karakter}\nAnime: ${animeQuote.anime}\nEpisode: ${animeQuote.episode}`;
      conn.sendFile(m.chat, animeQuote.gambar, "image.jpg", replyMessage, m, false, {
        contextInfo: {
          mentionedJid: [m.sender],
        },
      });
    } else {
      throw "Invalid API response";
    }
  } catch (e) {
    throw `Error: ${e.message || "Internal server error!"}`;
  }
};
export default {
  command: /^(anime)$/i,
  category: ["quotes"],
  help: ["anime"],
  handler,
};
