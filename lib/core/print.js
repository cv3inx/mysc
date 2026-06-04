import urlRegexSafe from "url-regex-safe";
import { parsePhoneNumber } from "awesome-phonenumber";
import terminalImageLib from "terminal-image";
import chalk from "chalk";
import { loadBaileys } from "./baileys.js";

let WAMessageStubType = null;
let urlRegex = urlRegexSafe({ strict: false });
let terminalImage = global.opts["img"] ? terminalImageLib : null;

// Format a JID for display. Only `@s.whatsapp.net` JIDs are real phone numbers;
// `@lid`, `@g.us`, newsletter, or empty ids aren't parseable, so
// parsePhoneNumber(...).number is undefined for them — fall back to the raw id.
function fmtJid(jid) {
  if (!jid || typeof jid !== "string") return String(jid || "");
  const num = jid.replace(/@.+/, "");
  try {
    const intl = parsePhoneNumber("+" + num)?.number?.international;
    if (intl) return intl;
  } catch {}
  return num;
}
export default (async function (
  m,
  conn = {
    user: {},
  }
) {
  if (!WAMessageStubType) {
    const baileys = await loadBaileys();
    WAMessageStubType =
      baileys.WAMessageStubType ||
      baileys.default?.WAMessageStubType ||
      baileys.proto?.MessageStubType ||
      {};
  }
  let _name = await conn.getName(m.sender);
  let sender = fmtJid(m.sender) + (_name ? " ~" + _name : "");
  let chat = await conn.getName(m.chat);
  let img;
  try {
    if (global.opts["img"] && terminalImage)
      img = /sticker|image/gi.test(m.mtype)
        ? await terminalImage.buffer(await m.download())
        : false;
  } catch (e) {
    console.error(e);
  }
  let filesize =
    (m.msg
      ? m.msg.vcard
        ? m.msg.vcard.length
        : m.msg.fileLength
          ? m.msg.fileLength.low || m.msg.fileLength
          : m.msg.axolotlSenderKeyDistributionMessage
            ? m.msg.axolotlSenderKeyDistributionMessage.length
            : m.text
              ? m.text.length
              : 0
      : m.text
        ? m.text.length
        : 0) || 0;
  let user = global.DATABASE?.data?.users?.[m.sender];
  let me = fmtJid(conn.user?.jid || "");

  // ── pretty header box ──────────────────────────────────────────────────────
  const time = new Date(
    1000 * (m.messageTimestamp?.low || m.messageTimestamp || Date.now() / 1000)
  ).toLocaleString("id-ID", { hour12: false });
  const sizeStr =
    filesize > 0
      ? `${(filesize / 1024 ** Math.floor(Math.log(filesize) / Math.log(1024))).toFixed(1)}${
          ["", ..."KMGTP"][Math.floor(Math.log(filesize) / Math.log(1024))] || ""
        }B`
      : "0B";
  const mtype = m.mtype
    ? m.mtype
        .replace(/message$/i, "")
        .replace("audio", m.msg?.ptt ? "PTT" : "audio")
        .replace(/^./, (v) => v.toUpperCase())
    : "-";
  const stub = m.messageStubType ? WAMessageStubType[m.messageStubType] : "";

  const bar = chalk.cyan("─".repeat(56));
  // label = emoji + a fixed-width 5-char name, so every value column lines up.
  const label = (emoji, name) => emoji + " " + chalk.dim(name.padEnd(5));
  const row = (emoji, name, value) => chalk.cyan("│ ") + label(emoji, name) + value;
  const lines = [
    chalk.cyan("┌") + bar,
    row("🤖", "BOT", chalk.greenBright(me) + chalk.dim(" ~" + (conn.user?.name || ""))),
    row("⏰", "TIME", chalk.yellow(time)),
    row("👤", "FROM", chalk.whiteBright(sender)),
    row(
      "💬",
      "CHAT",
      chalk.whiteBright(m.chat) +
        (chat ? chalk.dim(" ~" + chat) : "") +
        (m.isGroup ? chalk.magenta("  [group]") : "")
    ),
    row(
      "📦",
      "TYPE",
      chalk.blueBright(mtype) +
        chalk.dim(`  •  ${sizeStr}`) +
        chalk.dim(`  •  exp:${m.exp ?? "?"}`) +
        (user ? chalk.dim(`  •  limit:${user.limit}`) : "")
    ),
    ...(stub ? [row("📑", "STUB", chalk.gray(stub))] : []),
    chalk.cyan("└") + bar,
  ];
  console.log(lines.join("\n"));
  if (img) console.log(img.trimEnd());
  if (typeof m.text === "string" && m.text) {
    let log = m.text.replace(/\u200e+/g, "");
    let mdRegex =
      /(?<=(?:^|[\s\n])\S?)(?:([*_~])(.+?)\1|```((?:.||[\n\r])+?)```)(?=\S?(?:[\s\n]|$))/g;
    let mdFormat =
      (depth = 4) =>
      (_, type, text, monospace) => {
        let types = {
          _: "italic",
          "*": "bold",
          "~": "strikethrough",
        };
        text = text || monospace;
        return !types[type] || depth < 1
          ? text
          : chalk[types[type]](text.replace(mdRegex, mdFormat(depth - 1)));
      };
    if (log.length < 4096)
      log = log.replace(urlRegex, (url, i, text) => {
        let end = url.length + i;
        return i === 0 ||
          end === text.length ||
          (/^\s$/.test(text[end]) && /^\s$/.test(text[i - 1]))
          ? chalk.blueBright(url)
          : url;
      });
    log = log.replace(mdRegex, mdFormat(4));
    if (m.mentionedJid)
      for (let user of m.mentionedJid)
        log = log.replace(
          "@" + user.split`@`[0],
          chalk.blueBright("@" + (await conn.getName(user)))
        );
    const colored = m.error != null ? chalk.red(log) : m.isCommand ? chalk.yellow(log) : log;
    // indent each line of the body under a soft guide bar
    const body = colored
      .split("\n")
      .map((l) => chalk.cyan("┊ ") + l)
      .join("\n");
    console.log(body);
  }
  if (m.messageStubParameters)
    console.log(
      m.messageStubParameters
        .map((jid) => {
          jid = conn.decodeJid(jid);
          let name = conn.getName(jid);
          return chalk.gray(fmtJid(jid) + (name ? " ~" + name : ""));
        })
        .join(", ")
    );
  if (/document/i.test(m.mtype))
    console.log(`📄 ${m.msg.filename || m.msg.displayName || "Document"}`);
  else if (/ContactsArray/i.test(m.mtype)) console.log(`👨‍👩‍👧‍👦 ${" " || ""}`);
  else if (/contact/i.test(m.mtype)) console.log(`👨 ${m.msg.displayName || ""}`);
  else if (/audio/i.test(m.mtype)) {
    let s = m.msg.seconds || 0;
    console.log(
      `${m.msg.ptt ? "🎤 (PTT " : "🎵 ("}AUDIO) ${Math.floor(s / 60)
        .toString()
        .padStart(2, 0)}:${(s % 60).toString().padStart(2, 0)}`
    );
  }
  console.log();
});
// self-watch/hot-reload block removed during ESM migration (require.cache based)
