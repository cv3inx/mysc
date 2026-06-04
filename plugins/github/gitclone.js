import fetch from "node-fetch";
let regex = /(?:https|git)(?::\/\/|@)github\.com[\/:]([^\/:]+)\/(.+)/i;
const handler = async function (m, { args, usedPrefix, command }) {
  if (!args[0]) throw "link githubnya mana? contoh: https://github.com/BOTCAHX/RTXZY-MD";
  if (!regex.test(args[0])) throw "link salah!";
  let [, user, repo] = args[0].match(regex) || [];
  repo = repo.replace(/.git$/, "");
  let url = `https://api.github.com/repos/${user}/${repo}/zipball`;
  let filename = (
    await fetch(url, {
      method: "HEAD",
    })
  ).headers
    .get("content-disposition")
    .match(/attachment; filename=(.*)/)[1];
  m.reply(Config.wait);
  await conn.sendMessage(
    m.chat,
    {
      document: {
        url: url,
      },
      mimetype: "application/zip",
      fileName: filename.replace(".zip.zip", ".zip"),
    },
    {
      quoted: m,
    }
  );
};
export default {
  command: /gitclone/i,
  category: ["github"],
  limit: true,
  help: ["gitclone <url>"],
  handler,
};
