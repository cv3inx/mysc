import fetch from "node-fetch";
let handler = async (m, { text, usedPrefix, command }) => {
  if (!text) throw `*Example:* ${usedPrefix + command} <token>`;
  m.reply(Config.wait);
  try {
    let res = await (
      await fetch(
        api.url("/tools/2fa", {
          token: text,
        })
      )
    ).json();
    let content = `*2FA Verification Result*\n\n`;
    if (res.status && res.result) {
      content += `  ◦ *Token:* ${res.result.token}\n`;
    } else {
      content += "Token gagal didapatkan!.";
    }
    await m.reply(content);
  } catch (error) {
    throw Config.eror;
  }
};
handler.command = handler.help = ["2fa", "authenticator", "autentikator"];
handler.category = ["tools"];
handler.limit = true;
export default handler;
