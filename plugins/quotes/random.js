import fetch from "node-fetch";
const handler = async function (m, { conn, command }) {
  let anu = `─────〔 *${command}* 〕─────\n`;
  if (command === "bucin") {
    const res = await (await fetch(api.url("/random/katabucin"))).json();
    anu += res.bucin;
  } else if (command === "katailham") {
    const res = await (await fetch(api.url("/random/katailham"))).json();
    anu += res.hasil;
  } else if (command === "katadilan") {
    const res = await (await fetch(api.url("/random/katadilan"))).json();
    anu += res.dilan;
  } else if (command === "fiersa") {
    const res = await (await fetch(api.url("/random/fiersa"))).json();
    anu += res.fiersa;
  } else if (command === "fakta") {
    const res = await (await fetch(api.url("/random/fakta"))).json();
    anu += res.result;
  } else if (command === "nyindir") {
    const res = await (await fetch(api.url("/random/nyindir"))).json();
    anu += res.hasl;
  } else if (command === "ngawur") {
    const res = await (await fetch(api.url("/random/ngawur"))).json();
    anu += res.hasl;
  } else if (command === "jawa") {
    const res = await (await fetch(api.url("/random/quotesjawa"))).json();
    anu += res.quotes;
  } else if (command === "quotes") {
    const res = await (await fetch(api.url("/random/quotes"))).json();
    anu += res.quotes;
  } else if (command === "sunda") {
    const res = await (await fetch(api.url("/random/sunda"))).json();
    anu += res.hasl;
  } else if (command === "batak") {
    const res = await (await fetch(api.url("/random/batak"))).json();
    anu += res.hasl;
  } else if (command === "aceh") {
    const res = await (await fetch(api.url("/random/aceh"))).json();
    anu += res.hasl;
  } else if (command === "cina") {
    const res = await (await fetch(api.url("/random/china"))).json();
    anu += res.hasl;
  } else if (command === "minangkabau") {
    const res = await (await fetch(api.url("/random/minangkabau"))).json();
    anu += res.hasl;
  }
  m.reply(anu);
};
export default {
  command:
    /^(bucin|katailham|katadilan|fiersa|fakta|nyindir|ngawur|jawa|quotes|sunda|batak|aceh|cina|minangkabau)$/i,
  category: ["quotes"],
  isPremium: false,
  isOwner: false,
  isMods: false,
  isBotAdmin: false,
  isAdmin: false,
  isGroup: false,
  isPrivate: false,
  register: false,
  fail: null,
  help: [
    "bucin",
    "katailham",
    "katadilan",
    "fiersa",
    "fakta",
    "nyindir",
    "ngawur",
    "jawa",
    "quotes",
    "sunda",
    "batak",
    "aceh",
    "cina",
    "minangkabau",
  ],
  handler,
};
