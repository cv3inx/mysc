import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `contoh:\n${usedPrefix + command} betabotz`;
  try {
    let json = await fetch(
      api.url("/tools/styletext", {
        text: text,
      })
    );
    let data = await json.json();
    let caption = "";
    for (let x of data.result) {
      caption += `
${x.result}\n`;
    }
    return m.reply(caption);
  } catch (e) {
    console.log(e);
    throw `${Config.eror}`;
  }
};
export default {
  command: /^(font|styletext)$/i,
  category: ["tools"],
  limit: true,
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  fail: null,
  help: ["font", "styletext"].map((v) => v + " <text>"),
  handler,
};
