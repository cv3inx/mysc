import axios from "axios";
const handler = async function (m, { conn, text }) {
  if (!text) return conn.reply(m.chat, "Masukan Teksnya", m);
  axios.get(`https://some-random-api.ml/binary?text=${text}`).then((res) => {
    let hasil = `Teks : ${text}\nBinary : ${res.data.binary}`;
    conn.reply(m.chat, hasil, m);
  });
};
export default {
  command: /^(binary)$/i,
  category: ["tools"],
  limit: false,
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  exp: 0,
  fail: null,
  help: ["binary"].map((v) => v + " <teks>"),
  handler,
};
