let handler = async (m, { conn }) => {
  const asupan = [
    `https://api.betabotz.eu.org/api/asupan/rikagusriani?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/asupan/santuy?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/asupan/ukhty?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/asupan/bocil?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/asupan/gheayubi?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/asupan/natajadeh?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/asupan/euni?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/asupan/douyin?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/api/asupan/cecan?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/api/asupan/hijaber?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/api/asupan/asupan?apikey=${Config.lann}`,
    `https://api.betabotz.eu.org/api/api/asupan/anony?apikey=${Config.lann}`,
  ];
  try {
    const url = pickRandom(asupan);
    await conn.sendFile(m.chat, url, null, "", m);
  } catch (e) {
    console.log(e);
    m.reply("Maaf, video asupan tidak ditemukan");
  }
};
handler.help = ["asupan"];
handler.category = ["downloader"];
handler.command = /^asupan$/i;
handler.owner = false;
handler.premium = false;
handler.group = false;
handler.private = false;
function pickRandom(list) {
  return list[Math.floor(list.length * Math.random())];
}
export default handler;
