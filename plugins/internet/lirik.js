import fetch from "node-fetch";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text) throw `Ex: ${usedPrefix}${command} Bawa dia kembali`;
  await m.reply(Config.wait);
  try {
    let data = await (
      await fetch(
        api.url("/search/lirik", {
          lirik: text,
        })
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
    m.reply("Terjadi kesalahan, silakan coba lagi nanti");
  }
};
export default {
  command: /^(lirik|lyrics|lyric)$/i,
  category: ["internet"],
  help: ["lirik"].map((v) => v + " <Title>"),
  handler,
};
