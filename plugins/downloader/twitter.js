import fetch from "node-fetch";
const handler = async function (m, { conn, args, usedPrefix, command }) {
  if (!args[0])
    throw `Masukkan URL!\n\ncontoh:\n${usedPrefix + command} https://twitter.com/gofoodindonesia/status/1229369819511709697`;
  if (!args[0].match(/https?:\/\/(www\.)?(twitter\.com|x\.com)/gi)) throw "URL Tidak Ditemukan!";
  m.reply(Config.wait);
  try {
    const api = await fetch(
      api.url("/download/twitter2", {
        url: args[0],
      })
    );
    const res = await api.json();
    const mediaURLs = res.result.mediaURLs;
    const capt = `*Username: ${res.result.user_name} ${res.result.user_screen_name}*\n*Title: ${res.result.text}*\n*Replies: ${res.result.replies}*\n*Retweet: ${res.result.retweets}*`;
    for (const url of mediaURLs) {
      const response = await fetch(url);
      const buffer = await response.arrayBuffer().then(Buffer.from);
      await delay(3000); //3 detik jeda agar tidak spam
      conn.sendFile(m.chat, buffer, null, capt, m);
    }
  } catch (e) {
    throw "*Server Down!*";
  }
};
export default {
  command: ["twitter", "twitdl", "twitterdl"],
  category: ["downloader"],
  limit: true,
  isPremium: false,
  isOwner: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["twitter", "twitdl", "twitterdl"],
  handler,
};
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
