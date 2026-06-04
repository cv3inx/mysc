import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `contoh:\n${usedPrefix + command} erlanrahmat_14`;
  try {
    let api = await fetch(
      api.url("/stalk/ig", {
        username: text,
      })
    );
    let response = await api.json();
    if (response.status) {
      let { photoUrl, postsCount, followers, following, bio, fullName, username } = response.result;
      let capt;
      capt = `乂 *I G S T A L K E R*\n\n`;
      capt += `◦ *Username* : ${username}\n`;
      capt += `◦ *Full Name* : ${fullName}\n`;
      capt += `◦ *Bio* : ${bio}\n`;
      capt += `◦ *Followers* : ${followers}\n`;
      capt += `◦ *Following* : ${following}\n`;
      capt += `◦ *Total Post* : ${postsCount}\n`;
      capt += `\n`;
      return conn.sendFile(m.chat, photoUrl, "pp.png", capt, m);
    } else {
      throw "Sistem Sedang Bermasalah!";
    }
  } catch (e) {
    m.reply("Sistem Sedang Bermasalah!");
  }
};
export default {
  command: /^(igstalk)$/i,
  category: ["stalk"],
  limit: true,
  help: ["igstalk <username>"],
  handler,
};
