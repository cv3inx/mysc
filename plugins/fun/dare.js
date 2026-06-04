import fetch from "node-fetch";
const handler = async function (m, { conn }) {
  let img = "https://i.ibb.co/305yt26/bf84f20635dedd5dde31e7e5b6983ae9.jpg";
  let dare = await fetch(api.url("/random/dare")).then((result) => result.json());
  conn.sendFile(m.chat, img, "dare.png", `*DARE*\n\n“${dare.result}”`, m);
};
export default {
  command: /^(dare|berani|tantangan)$/i,
  category: ["fun"],
  limit: true,
  help: ["dare"],
  handler,
};
