import axios from "axios";
const handler = async function (m, { conn }) {
  try {
    var response = await axios.get(api.url("/search/gempa"));
    var dataGempa = response.data.result.result;
    var caption = `Waktu : ${dataGempa.waktu}\nLintang : ${dataGempa.Lintang}\nBujur : ${dataGempa.Bujur}\nMagnitude : ${dataGempa.Magnitudo}\nKedalaman : ${dataGempa.Kedalaman}\nWilayah : ${dataGempa.Wilayah}`;
    conn.sendFile(m.chat, dataGempa.image, "map.png", caption, m);
  } catch (e) {
    console.log(e);
    conn.reply(m.chat, "Terjadi kesalahan saat mengambil data gempa", m);
  }
};
export default {
  command: ["infogempa", "gempa"],
  category: ["info"],
  limit: true,
  isPremium: false,
  help: ["infogempa", "gempa"],
  handler,
};
