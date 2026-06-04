import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text)
    throw `Penggunaan:\n${usedPrefix + command} <teks>\n\nContoh:\n${usedPrefix + command} Jakarta`;
  try {
    let res = await fetch(
      api.url("/tools/cuaca", {
        query: text,
      })
    );
    if (!res.ok) throw "Lokasi tidak ditemukan";
    let json = await res.json();
    if (!json.status || json.code !== 200) throw Config.eror;
    let result = json.result;
    m.reply(
      `Lokasi: ${result.location}\nNegara: ${result.country}\nCuaca: ${result.weather}\nSuhu saat ini: ${result.currentTemp}\nSuhu tertinggi: ${result.maxTemp}\nSuhu terendah: ${result.minTemp}\nKelembapan: ${result.humidity}\nAngin: ${result.windSpeed}`
    );
  } catch (error) {
    m.reply("Terjadi error saat mencari informasi cuaca, silakan coba lagi nanti");
  }
};
export default {
  command: /^(cuaca|weather)$/i,
  category: ["internet"],
  help: ["cuaca"],
  handler,
};
