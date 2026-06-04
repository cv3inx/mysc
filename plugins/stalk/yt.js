import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `contoh:\n${usedPrefix + command} deaafrizal`;
  try {
    let api = await fetch(
      api.url("/stalk/yt", {
        username: text,
      })
    );
    let response = await api.json();
    if (response.status) {
      let {
        channelId,
        url,
        channelName,
        avatar,
        isVerified,
        subscriberH,
        subscriber,
        description,
      } = response.result.data[0];
      let capt;
      capt = `乂 *Y O U T U B E  C H A N N E L*\n\n`;
      capt += `◦ *Channel ID* : ${channelId}\n`;
      capt += `◦ *URL* : ${url}\n`;
      capt += `◦ *Channel Name* : ${channelName}\n`;
      capt += `◦ *Avatar* : ${avatar}\n`;
      capt += `◦ *Verified* : ${isVerified}\n`;
      capt += `◦ *Subscribers* : ${subscriberH}\n`;
      capt += `◦ *Subscriber Count* : ${subscriber}\n`;
      capt += `◦ *Description* : ${description}\n`;
      capt += `\n`;
      return conn.sendFile(m.chat, avatar, "pp.png", capt, m);
    } else {
      throw "Sistem Sedang Bermasalah!";
    }
  } catch (e) {
    m.reply("Sistem Sedang Bermasalah!");
  }
};
export default {
  command: /^(ytstalk)$/i,
  category: ["stalk"],
  limit: true,
  help: ["ytstalk <username>"],
  handler,
};
