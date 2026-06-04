import qrcode from "qrcode";
const handler = async function (m, { conn, text }) {
  if (!text) throw "teksnya mana?";
  conn.sendFile(
    m.chat,
    await qrcode.toDataURL(text.slice(0, 2048), {
      scale: 8,
    }),
    "qrcode.png",
    "",
    m
  );
};
export default {
  command: /^qr(code)?$/i,
  category: ["tools"],
  isBotAdmin: false,
  isAdmin: false,
  fail: null,
  help: ["", "code"].map((v) => "qr" + v + " <teks>"),
  handler,
};
