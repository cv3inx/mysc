import fetch from "node-fetch";
const handler = async function (m, { conn, args }) {
  let text;
  if (args.length >= 1) {
    text = args.slice(0).join(" ");
  } else if (m.quoted && m.quoted.text) {
    text = m.quoted.text;
  } else throw "Input teks atau reply teks yang ingin di jadikan carbon!";
  if (!text) return m.reply("masukan text");
  try {
    m.reply(Config.wait);
    let img = await fetch(
      api.url("/maker/carbon", {
        text: text,
      })
    ).then((res) => res.json());
    await conn.sendFile(m.chat, img.result, "img.jpeg", "", m);
  } catch (e) {
    throw `${Config.eror}`;
  }
};
export default {
  command: /^(carbon|carbonara)$/i,
  category: ["maker"],
  limit: true,
  help: ["carbon"],
  handler,
};
