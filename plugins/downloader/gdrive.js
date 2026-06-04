import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text)
    throw `*Example:* ${usedPrefix + command} https://drive.google.com/file/d/1thDYWcS5p5FFhzTpTev7RUv0VFnNQyZ4/view?usp=drivesdk`;
  m.reply(Config.wait);
  try {
    let json = await fetch(
      api.url("/download/gdrive", {
        url: text,
      })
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
export default {
  command: ["gdrive", "gdrivedl"],
  category: ["downloader"],
  limit: true,
  help: ["gdrive", "gdrivedl"],
  handler,
};
