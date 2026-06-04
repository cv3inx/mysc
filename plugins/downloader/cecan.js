import fetch from "node-fetch";
const handler = async function (m, { conn, command }) {
  let api1 = `https://api.betabotz.eu.org/api/cecan/${command}?apikey=${Config.lann}`;
  let api2 = `https://api.botcahx.eu.org/api/cecan/${command}?apikey=${btc}`;
  let buffer = await fetch(api1)
    .then((res) => res.arrayBuffer().then(Buffer.from))
    .catch(async (err) => {
      console.log(`API 1 failed with error: ${err}. Trying API 2...`);
      buffer = await fetch(api2).then((res) => res.arrayBuffer().then(Buffer.from));
      return buffer;
    });
  conn.sendFile(m.chat, buffer, "hasil.jpg", `Random ${command}`, m);
};
export default {
  command: [
    "china",
    "vietnam",
    "thailand",
    "indonesia",
    "korea",
    "japan",
    "malaysia",
    "justinaxie",
    "jeni",
    "jiso",
    "ryujin",
    "rose",
    "hijaber",
  ],
  category: ["downloader"],
  limit: true,
  help: [
    "china",
    "vietnam",
    "thailand",
    "indonesia",
    "korea",
    "japan",
    "malaysia",
    "justinaxie",
    "jeni",
    "jiso",
    "ryujin",
    "rose",
    "hijaber",
  ],
  handler,
};
