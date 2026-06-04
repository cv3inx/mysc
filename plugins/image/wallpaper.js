let handler = async (m, { conn }) => {
  try {
    let apiUrl = api.url("/wallpaper/wallhp");
    await conn.sendMessage(
      m.chat,
      {
        image: {
          url: apiUrl,
        },
        caption: `Berikut adalah wallpaper random untuk Anda!`,
      },
      {
        quoted: m,
      }
    );
  } catch (error) {
    console.error(error);
    throw `Terjadi kesalahan: ${error.message || error}`;
  }
};
handler.category = ["image", "internet"];
handler.help = ["wallpaper"];
handler.command = /^(wallpaper)$/i;
handler.limit = true;
export default handler;
