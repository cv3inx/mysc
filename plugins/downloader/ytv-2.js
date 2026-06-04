import youtube from "yt-search";
const handler = async function (m, { conn, text }) {
  if (!text) throw "Url nya mana?";
  m.reply("_Proses..._");
  var search = await youtube(text);
  var convert = search.videos[0];
  let url = `https://aemt.me/youtube?url=${convert.url}&filter=audioandvideo&quality=highestvideo&contenttype=video/mp4`;
  conn.sendMessage(
    m.chat,
    {
      video: {
        url: url,
      },
      mimetype: "video/mp4",
    },
    {
      quoted: m,
    }
  );
};
export default {
  command: ["ytv2"],
  category: ["downloader"],
  help: ["ytv2"],
  handler,
};
