import axios from "axios";
const handler = async function (m, { conn, args, usedPrefix, command }) {
  m.reply(Config.wait);
  try {
    let url = `https://api.betabotz.eu.org/api/anime/${command}?apikey=${Config.lann}`;
    let response = await axios.get(url, {
      responseType: "arraybuffer",
    });
    conn.sendFile(m.chat, response.data, "", "", m);
  } catch (e) {
    conn.reply(m.chat, Config.eror, m);
  }
};
export default {
  command:
    /^(umaru|keneki|megumin|yotsuba|shinomiya|yumeko|tejina|chiho|toukachan|akira|itori|kurumi|sagiri|eba|deidara|itachi|madara|asuna|ayuzawa|chitoge|emilia|hestia|inori|ana|miku|kaori|shizuka|doraemon|kaga|koturi|mikasa|akiyama|gremory|isuzu|shina|kagura|shinka|tsunade|sasuke|sakura|rize|nezuko|boruto|naruto|erza|minato|elaina|yuri|shota|waifu|loli|hinata)$/i,
  category: ["image"],
  limit: true,
  help: [
    "umaru",
    "kaneki",
    "megumin",
    "yotsuba",
    "shinomiya",
    "yumeko",
    "tejina",
    "chiho",
    "toukachan",
    "akira",
    "itori",
    "kurumi",
    "sagiri",
    "eba",
    "deidara",
    "itachi",
    "madara",
    "asuna",
    "ayuzawa",
    "chitoge",
    "emilia",
    "hestia",
    "inori",
    "ana",
    "miku",
    "kaori",
    "shizuka",
    "doraemon",
    "kaga",
    "kotori",
    "mikasa",
    "akiyama",
    "gremory",
    "isuzu",
    "shina",
    "kagura",
    "shinka",
    "tsunade",
    "sasuke",
    "sakura",
    "rize",
    "nezuko",
    "boruto",
    "naruto",
    "erza",
    "minato",
    "elaina",
    "yuri",
    "shota",
    "waifu",
    "loli",
    "hinata",
  ],
  handler,
};
