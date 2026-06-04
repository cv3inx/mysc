import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `Input Text Dan Karakter!\nExample: ${usedPrefix + command} hai Kirito|Kirito`;
  try {
    let [prompt, logic] = text.split("|");
    m.reply(`Tunggu sebentar...`);
    let res = await fetch(
      api.url("/search/c-ai", {
        prompt: `${prompt}?`,
        char: logic,
      })
    );
    let json = await res.json();
    m.reply(json.message);
  } catch (error) {
    console.error(error);
    m.reply("Terjadi kesalahan saat menjalankan perintah.");
  }
};
export default {
  command: ["c-ai", "character-ai"],
  category: ["tools"],
  limit: false,
  isOwner: false,
  isGroup: false,
  isPrivate: false,
  help: ["c-ai", "character-ai"],
  handler,
};
