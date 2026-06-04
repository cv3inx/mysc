const handler = async function (m, { conn }) {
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
export default {
  command: /^(wallpaper)$/i,
  category: ["image", "internet"],
  limit: true,
  help: ["wallpaper"],
  handler,
};
