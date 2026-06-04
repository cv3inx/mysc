import fetch from "node-fetch";
const handler = async function (m, { text, usedPrefix, command }) {
  if (!text) throw `*Example:* ${usedPrefix + command} 081324323543`;
  m.reply(Config.wait);
  try {
    let res = await fetch(
      api.url("/tools/getcontact", {
        nomer: text,
        aksesKey: Config.aksesKey,
      })
    );
    let json = await res.json();
    if (json.status && json.profile) {
      let content = `  ◦ name:* ${json.profile.name || "-"}\n`;
      content += `  ◦ *Nama:* ${json.profile.surname || "-"}\n`;
      content += `  ◦ *phoneNumber:* ${json.profile.phoneNumber || "-"}\n`;
      content += `  ◦ *displayNumber:* ${json.profile.displayNumber || "-"}\n`;
      content += `  ◦ *country:* ${json.profile.country || "-"}\n`;
      content += `  ◦ *countryCode:* ${json.profile.countryCode || "-"}\n`;
      content += `  ◦ *displayName:* ${json.profile.displayName || "-"}\n`;
      content += `  ◦ *tagCount:* ${json.profile.tagCount || "-"}\n`;
      content += `  ◦ *Email:* ${json.profile.email || "-"}\n`;
      content += `  ◦ *Trust Score:* ${json.profile.trustScore || "-"}\n`;
      await conn.sendMessage(
        m.chat,
        {
          image: {
            url: json.profile.profileImage,
          },
          caption: content,
        },
        {
          quoted: m,
        }
      );
    } else {
      console.log(json);
      await m.reply("Nomor yang kamu input tidak ditemukan!");
    }
  } catch (error) {
    console.error(error);
  }
};
export default {
  command: ["getcontact", "getco"],
  category: ["tools"],
  limit: true,
  help: ["getcontact", "getco"],
  handler,
};
