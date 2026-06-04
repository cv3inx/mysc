import fetch from "node-fetch";
let handler = async (m, { conn, text, usedPrefix, command }) => {
  if (!text) throw `Ex: ${usedPrefix}${command} Bawa dia kembali`;
  await m.reply(Config.wait);
  try {
    let data = await (
      await fetch(
        `https://api.betabotz.eu.org/api/search/lirik?lirik=${text}&apikey=${Config.lann}`
      )
    ).json();
    let caption = `
${data.result.lyrics}

ℹ️ More info:
🔗 ${data.result.image}
🎤 Artist: ${data.result.artist}`;
    await conn.sendMessage(
      m.chat,
      {
        image: {
          url: data.result.image,
        },
        caption: caption,
        mentions: [m.sender],
      },
      {
        quoted: m,
      }
    );
    await conn.sendMessage(
      m.chat,
      {
        image: {
          url: data.result.image,
        },
        caption: caption,
        mentions: [m.sender],
      },
      {
        quoted: m,
      }
    );
    await conn.sendMessage(
      m.chat,
      {
        image: {
          url: data.result.image,
        },
        caption: caption,
        mentions: [m.sender],
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    console.log(e);
    m.reply("Terjadi kesalahan, silahkan coba lagi nanti");
  }
};
handler.help = ["lirik"].map((v) => v + " <Title>");
handler.category = ["internet"];
handler.command = /^(lirik|lyrics|lyric)$/i;
export default handler;
