import fetch from "node-fetch";
const handler = async function (m, { conn, command }) {
  let buffer = await fetch(`https://telegra.ph/file/99d0a7706c94210faff75.jpg`).then((res) =>
    res.arrayBuffer().then(Buffer.from)
  );
  conn.sendFile(
    m.chat,
    buffer,
    "hasil.jpg",
    `*Jika telah melakukan pembayaran silakan kirimkan bukti pembayaran ke WhatsApp Owner.*`,
    m
  );
};
export default {
  command: ["donasi", "donate", "sewa", "sewabot", "belibot"],
  category: ["main"],
  help: ["donasi", "donate", "sewa", "sewabot", "belibot"],
  handler,
};
