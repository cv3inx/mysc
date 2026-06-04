let handler = async (m, { conn }) => {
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
