import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  const q = [
    //tambahin sendiri saya ga pernah nontooon
    "japanese",
    "boobs",
  ];
  const pick = q[Math.floor(Math.random() * q.length)];
  try {
    const res = await fetch(
      api.url("/search/xnxx", {
        query: pick,
      })
    );
    const api = await res.json();
    const ranData = await getRandomResult(api);
    let capt = `乂 *R A N D O M B O K E P*\n\n`;
    capt += `  ◦ Title : ${ranData.title}\n`;
    capt += `  ◦ Views : ${ranData.views}\n`;
    capt += `  ◦ Quality : ${ranData.quality}\n`;
    capt += `  ◦ Duration : ${ranData.duration}\n`;
    capt += `  ◦ Link : ${ranData.link}\n`;
    const getDl = await (
      await fetch(
        api.url("/download/xnxxdl", {
          url: ranData.link,
        })
      )
    ).json();
    conn.sendFile(m.chat, getDl.result.url, null, capt, m);
  } catch (error) {
    throw `🚩 *Data Tidak Ditemukan*`;
  }
};
export default {
  command: ["randombokep"],
  category: ["internet"],
  limit: 500,
  isPremium: true,
  isNsfw: true,
  help: ["randombokep"],
  handler,
};
function getRandomResult(data) {
  const results = data.result;
  const randomIndex = Math.floor(Math.random() * results.length);
  return results[randomIndex];
}
