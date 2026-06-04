import fetch from "node-fetch";
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text)
    throw `*Example:* ${usedPrefix + command} https://drive.google.com/file/d/1thDYWcS5p5FFhzTpTev7RUv0VFnNQyZ4/view?usp=drivesdk`;
  m.reply(Config.wait);
  try {
    let json = await fetch(
      `https://api.betabotz.eu.org/api/download/gdrive?url=${text}&apikey=${Config.lann}`
    ).then((res) => res.json());
    conn.sendMessage(
      m.chat,
      {
        document: {
          url: json.result.data,
        },
        fileName: json.result.fileName,
        mimetype: json.result.mimetype,
      },
      {
        quoted: m,
      }
    );
  } catch (e) {
    throw `Error: ${Config.eror}`;
  }
};
handler.command = handler.help = ["gdrive", "gdrivedl"];
handler.category = ["downloader"];
handler.limit = true;
export default handler;
