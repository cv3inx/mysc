import fetch from "node-fetch";
const handler = async function (m, { text }) {
  if (!text) throw "Masukan url/link nya mana?\n> .tinyurl https://google.com";
  let res = await fetch(
    api.url("/tools/tinyurl", {
      link: text,
    })
  );
  let json = await res.json();
  if (json.status) m.reply(json.result);
  else throw "Link Invalid!\nPeriksa url anda";
};
export default {
  command: /^tinyurl$/i,
  category: ["shortlink"],
  help: ["tinyurl"].map((v) => v + " <link>"),
  handler,
};
