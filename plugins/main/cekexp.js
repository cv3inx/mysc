import fetch from "node-fetch";
let handler = async (m, { text }) => {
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
handler.command = handler.help = ["checkexp", "cekexp", "expapi"];
handler.category = ["main"];
handler.private = true;
handler.owner = true;
handler.rowner = true;
export default handler;
