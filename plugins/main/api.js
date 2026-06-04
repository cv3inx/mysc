// Example usage of the global API client (see lib/api.js):
//   api.text("/checkkey", { apikey })  ->  GET .../api/checkkey?apikey=...
const handler = async function (m, { text }) {
  if (!text) throw `Masukan Apikey!`;
  try {
    let body = await api.text("/checkkey", {
      apikey: text,
    });
    m.reply(body);
  } catch (e) {
    console.log(e);
    m.reply("Apikey tidak terdaftar!");
  }
};
export default {
  command: ["checkapi", "api"],
  category: ["main"],
  isPrivate: true,
  help: ["checkapi", "api"],
  handler,
};
