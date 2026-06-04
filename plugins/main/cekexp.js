import fetch from "node-fetch";
const handler = async function (m, { text }) {
  if (!text) throw `Masukan Username Di Website Api!`;
  try {
    let api = await fetch(
      api.url("/checkexp", {
        username: text,
      })
    );
    let body = await api.text();
    m.reply(body);
  } catch (e) {
    console.log(e);
    m.reply("Username tidak terdaftar!");
  }
};
export default {
  command: ["checkexp", "cekexp", "expapi"],
  category: ["main"],
  isOwner: true,
  isROwner: true,
  isPrivate: true,
  help: ["checkexp", "cekexp", "expapi"],
  handler,
};
