import fetch from "node-fetch";
const handler = async function (m, { conn, command }) {
  let res = await fetch(api.url("/wallpaper/couplepp"));
  if (res.status != 200) throw await res.text();
  let json = await res.json();
  if (!json.status) throw json;
  conn.sendFile(m.chat, json.result.female, "pp.jpg", "PP Cewenya", m);
  conn.sendFile(m.chat, json.result.male, "pria.jpg", "PP Cowonya", m);
};
export default {
  command: /^ppcp$/i,
  category: ["internet"],
  help: ["ppcp"],
  handler,
};
