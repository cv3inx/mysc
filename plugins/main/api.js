// Example usage of the global API client (see lib/api.js):
//   api.text("/checkkey", { apikey })  ->  GET .../api/checkkey?apikey=...
let handler = async (m, { text }) => {
  if (!text) throw `Masukan Apikey!`;
  try {
    let body = await api.text("/checkkey", { apikey: text });
    m.reply(body);
  } catch (e) {
    console.log(e);
    m.reply("Apikey tidak terdaftar!");
  }
};
handler.command = handler.help = ["checkapi", "api"];
handler.category = ["main"];
handler.private = true;
export default handler;
