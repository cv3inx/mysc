import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  let img = "https://i.ibb.co/305yt26/bf84f20635dedd5dde31e7e5b6983ae9.jpg";
  let truth = await fetch(api.url("/random/truth")).then((result) => result.json());
  conn.sendFile(m.chat, img, "truth.png", `*TRUTH*\n\n“${truth.result}”`, m);
};
export default {
  command: /^(truth|kebenaran|kejujuran)$/i,
  category: ["fun"],
  limit: true,
  help: ["truth"],
  handler,
};
