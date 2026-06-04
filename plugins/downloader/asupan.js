const handler = async function (m, { conn }) {
  const asupan = [
    api.url("/asupan/rikagusriani"),
    api.url("/asupan/santuy"),
    api.url("/asupan/ukhty"),
    api.url("/asupan/bocil"),
    api.url("/asupan/gheayubi"),
    api.url("/asupan/natajadeh"),
    api.url("/asupan/euni"),
    api.url("/asupan/douyin"),
    api.url("/api/asupan/cecan"),
    api.url("/api/asupan/hijaber"),
    api.url("/api/asupan/asupan"),
    api.url("/api/asupan/anony"),
  ];
  try {
    const url = pickRandom(asupan);
    await conn.sendFile(m.chat, url, null, "", m);
  } catch (e) {
    console.log(e);
    m.reply("Maaf, video asupan tidak ditemukan");
  }
};
function pickRandom(list) {
  return list[Math.floor(list.length * Math.random())];
}
export default {
  command: /^asupan$/i,
  category: ["downloader"],
  isPremium: false,
  isOwner: false,
  isGroup: false,
  isPrivate: false,
  help: ["asupan"],
  handler,
};
