import fetch from "node-fetch";
const handler = async function (m, { conn, args, usedPrefix, command }) {
  if (!args[0])
    throw `Masukan URL!\n\ncontoh:\n${usedPrefix + command} https://www.facebook.com/100084756252836/videos/3391018171153874/?idorvanity=2765173437119338&mibextid=rS40aB7S9Ucbxw6v`;
  try {
    m.reply("*Please wait..*");
    const url = args[0];
    const get = await fetch(
      api.url("/download/fbdown", {
        url: url,
      })
    );
    var js = await get.json();
    conn.sendFile(m.chat, js.result[0]._url, "fb.mp4", "", m);
  } catch (e) {
    console.log(e);
    if (m.sender) {
      conn.reply(m.chat, `_*Terjadi kesalahan!*_`, m);
    }
  }
};
export default {
  command: /^(fb|facebook|facebookdl|fbdl|fbdown|dlfb)$/i,
  category: ["downloader"],
  limit: true,
  isPremium: false,
  isOwner: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: true,
  isPrivate: false,
  fail: null,
  help: ["facebook"],
  handler,
};
