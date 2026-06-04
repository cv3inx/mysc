import fetch from "node-fetch";
const handler = async function (m, { conn, text, usedPrefix, command }) {
  if (!text) throw `Use example ${usedPrefix}${command} Minecraft`;
  try {
    const res = await (
      await fetch(
        api.url("/search/googleimage", {
          text1: text,
        })
      )
    ).json();
    if (!res.status) throw Config.eror;
    let image = pickRandom(res.result).url;
    conn.sendFile(
      m.chat,
      image,
      "google.jpg",
      `*G O O G L E*\n*Result:* ${text}\n*Source:* https://google.com`,
      m
    );
  } catch (e) {
    throw Config.eror;
  }
};
export default {
  command: /^(gimage|image)$/i,
  category: ["internet"],
  help: ["gimage <query>", "image <query>"],
  handler,
};
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
