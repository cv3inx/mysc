import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  let res = await fetch(api.url("/webzone/gore")).then((result) => result.json());
  let anu = `
─────> *GORE* <─────

*JUDUL*:
${res.result.title}\n
*AUTHOR*: ${res.result.author}
*VIEW*: ${res.result.views}
*COMMENT*: ${res.result.comments}
*LINK*: ${res.result.url}\n
\`gunakan vpn jika ingin menonton\`
`;
  conn.sendMessage(
    m.chat,
    {
      text: anu,
      mentions: [m.sender],
    },
    {}
  );
};
export default {
  command: /^(gore)$/i,
  category: ["internet", "downloader"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: true,
  isPrivate: false,
  fail: null,
  help: ["gore"],
  handler,
};
