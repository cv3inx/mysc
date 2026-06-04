import * as simple from "./lib/core/simple.js";
import util from "util";
import { ensureUser, ensureChat, ensureMemgc } from "./lib/database/db.js";
import printMessage from "./lib/core/print.js";
import { dfail } from "./lib/utils/messages.js";
import { resolvePermissions } from "./lib/core/permissions.js";
import { matchPrefix, commandMatches, checkAccess } from "./lib/core/plugin-runner.js";

// dfail stays global for plugins that reference it as a fallback `fail` handler.
global.dfail = dfail;

const isNumber = (x) => typeof x === "number" && !isNaN(x);
const delay = (ms) => isNumber(ms) && new Promise((resolve) => setTimeout(resolve, ms));

const toJid = (v) => String(v).replace(/[^0-9]/g, "") + "@s.whatsapp.net";

// Plugins that must keep working even when the chat is banned/muted.
const BAN_EXEMPT = new Set([
  "group-modebot.js",
  "owner-unbanchat.js",
  "owner-exec.js",
  "owner-exec2.js",
  "tool-delete.js",
]);

// ── pipeline steps ───────────────────────────────────────────────────────────

// Apply the CLI-mode gates (--self, --pconly, …). Returns false to drop the msg.
function passesModeGates(m) {
  if (opts["nyimak"]) return false;
  if (!m.fromMe && (opts["self"] || global.opts?.self)) {
    const owners = (Config.owner || []).map(toJid);
    if (conn?.user?.jid) owners.push(conn.user.jid);
    if (!owners.includes(m.sender)) return false;
  }
  if (opts["pconly"] && m.chat.endsWith("g.us")) return false;
  if (opts["gconly"] && !m.chat.endsWith("g.us")) return false;
  if (opts["swonly"] && m.chat !== "status@broadcast") return false;
  return true;
}

// Run every plugin's `.all` hook (fired on every message).
async function runAllHooks(conn, m, chatUpdate) {
  for (const name in global.plugins) {
    const plugin = global.plugins[name];
    if (!plugin || plugin.disabled || typeof plugin.all !== "function") continue;
    try {
      await plugin.all.call(conn, m, chatUpdate);
    } catch (e) {
      if (typeof e !== "string") console.error(e);
    }
  }
}

// Bump the per-user / per-group command counters for a matched command.
function bumpCommandStats(m) {
  const chat = global.db.data.chats[m.chat];
  const user = global.db.data.users[m.sender];
  if (m.isGroup && chat?.memgc?.[m.sender]) {
    chat.memgc[m.sender].command++;
    chat.memgc[m.sender].commandTotal++;
    chat.memgc[m.sender].lastCmd = Date.now();
  }
  if (user) {
    user.command++;
    user.commandTotal++;
    user.lastCmd = Date.now();
  }
}

// Report a plugin error to the console (with API keys redacted).
async function reportPluginError(conn, m, e, usedPrefix, command, args) {
  m.error = e;
  console.error(e);
  if (!e) return;
  let text = util.format(e);
  for (const key of Object.values(Config.APIKeys))
    if (key) text = text.replace(new RegExp(key, "g"), "#HIDDEN#");
  if (e.name) {
    for (const jid of Config.owner.map(toJid).filter((v) => v != conn.user.jid)) {
      const data = (await conn.onWhatsApp(jid))[0] || {};
      if (data.exists)
        console.error(
          `Plugin:${m.plugin} | Sender:@${m.sender.split("@")[0]} | Chat:${m.chat} | Command:${usedPrefix}${command} ${args.join(" ")} | Error:${text}`
        );
    }
  }
  m.reply(text);
}

// Update global per-plugin usage stats in the DB (success/total/last).
function updatePluginStats(m) {
  const stats = global.db.data.stats;
  const user = m.sender && global.db.data.users[m.sender];
  if (user) {
    user.exp += m.exp;
    user.limit -= m.limit * 1;
  }
  if (!m.plugin) return;
  const now = Date.now();
  const ok = m.error == null;
  let stat;
  if (m.plugin in stats) {
    // repair any non-numeric fields on a pre-existing entry before incrementing
    stat = stats[m.plugin];
    if (!isNumber(stat.total)) stat.total = 1;
    if (!isNumber(stat.success)) stat.success = ok ? 1 : 0;
    if (!isNumber(stat.last)) stat.last = now;
    if (!isNumber(stat.lastSuccess)) stat.lastSuccess = ok ? now : 0;
  } else {
    stat = stats[m.plugin] = {
      total: 1,
      success: ok ? 1 : 0,
      last: now,
      lastSuccess: ok ? now : 0,
    };
  }
  stat.total += 1;
  stat.last = now;
  if (ok) {
    stat.success += 1;
    stat.lastSuccess = now;
  }
}

// Try to run one matched command plugin. Returns true once a command executed
// (so the caller can stop scanning further plugins).
async function runCommandPlugin(conn, m, name, plugin, match, flags) {
  const usedPrefix = (match[0] || "")[0];
  if (!usedPrefix) return false;

  const noPrefix = m.text.replace(usedPrefix, "");
  let [command, ...args] = noPrefix.trim().split` `.filter((v) => v);
  args = args || [];
  const _args = noPrefix.trim().split` `.slice(1);
  const text = _args.join` `;
  command = (command || "").toLowerCase();

  if (!commandMatches(plugin, command)) return false;
  m.plugin = name;

  const chat = global.db.data.chats[m.chat];
  const user = global.db.data.users[m.sender];
  if (m.chat in global.db.data.chats || m.sender in global.db.data.users) {
    if (!BAN_EXEMPT.has(name) && (chat?.isBanned || chat?.mute)) return "stop";
    if (name != "unbanchat.js" && chat?.isBanned) return "stop";
    if (name != "unbanuser.js" && user?.banned) return "stop";
    bumpCommandStats(m);
  }

  if (!checkAccess(plugin, m, conn, flags)) return false;

  const _user = global.db.data.users[m.sender];
  if (plugin.register == true && _user.registered == false) {
    dfail("unreg", m, conn);
    return false;
  }

  m.isCommand = true;
  const xp = "exp" in plugin ? parseInt(plugin.exp) : 17;
  if (xp > 200) m.reply("Ngecit -_-");
  else m.exp += xp;

  if (!flags.isPrems && plugin.limit && _user.limit < plugin.limit * 1) {
    conn.reply(
      m.chat,
      `Limit anda habis, silahkan beli melalui *${usedPrefix}buy* atau beli di *${usedPrefix}shop*`,
      m
    );
    return false;
  }
  if (plugin.level > _user.level) {
    conn.reply(
      m.chat,
      `diperlukan level ${plugin.level} untuk menggunakan perintah ini. Level kamu ${_user.level}\m gunakan .levelup untuk menaikan level!`,
      m
    );
    return false;
  }

  const extra = {
    match,
    usedPrefix,
    noPrefix,
    _args,
    args,
    command,
    text,
    conn,
    ...flags,
    chatUpdate: m._chatUpdate,
  };
  try {
    await plugin.call(conn, m, extra);
    if (!flags.isPrems) m.limit = m.limit || plugin.limit || false;
  } catch (e) {
    await reportPluginError(conn, m, e, usedPrefix, command, args);
  } finally {
    if (typeof plugin.after === "function") {
      try {
        await plugin.after.call(conn, m, extra);
      } catch (e) {
        console.error(e);
      }
    }
    if (m.limit) m.reply(+m.limit + " Limit terpakai");
  }
  return true; // a command ran — stop scanning
}

// ── handler module ───────────────────────────────────────────────────────────
const handlerModule = {
  async handler(chatUpdate) {
    if (global.db.data == null) await loadDatabase();
    this.msgqueque = this.msgqueque || [];
    if (!chatUpdate) return;
    if (chatUpdate.messages.length > 1) console.log(chatUpdate.messages);

    let m = chatUpdate.messages[chatUpdate.messages.length - 1];
    if (!m) return;

    try {
      m = simple.smsg(this, m) || m;
      if (!m) return;
      m._chatUpdate = chatUpdate;
      m.exp = 0;
      m.limit = false;

      try {
        await ensureUser(global.db.data, m.sender, this.getName.bind(this));
        ensureChat(global.db.data, m.chat);
        ensureMemgc(global.db.data, m.chat, m.sender);
      } catch (e) {
        console.error(e);
      }

      if (!passesModeGates(m)) return;
      if (typeof m.text !== "string") m.text = "";
      if (opts["queque"] && m.text) {
        this.msgqueque.push(m.id || m.key.id);
        await delay(this.msgqueque.length * 1000);
      }

      await runAllHooks(this, m, chatUpdate);

      // ignore bot/own protocol echoes
      if (
        m.id.startsWith("3EB0") ||
        (m.id.startsWith("BAE5") && m.id.length === 16) ||
        (m.isBaileys && m.fromMe)
      )
        return;

      m.exp += Math.ceil(Math.random() * 10);

      const flags = await resolvePermissions(this, m);

      for (const name in global.plugins) {
        const plugin = global.plugins[name];
        if (!plugin || plugin.disabled) continue;
        if (!opts["restrict"] && plugin.category?.includes("admin")) continue;

        const match = matchPrefix(plugin, m.text, this);

        if (typeof plugin.before === "function") {
          if (await plugin.before.call(this, m, { match, conn: this, ...flags, chatUpdate }))
            continue;
        }
        if (typeof plugin !== "function") continue;

        const result = await runCommandPlugin(this, m, name, plugin, match, flags);
        if (result === "stop") return;
        if (result) break;
      }
    } catch (e) {
      console.error(e);
    } finally {
      if (m) updatePluginStats(m);
      try {
        printMessage(m, this);
      } catch (e) {
        console.log(m, m.quoted, e);
      }
      if (opts["autoread"]) await this.readMessages([m.key]);
    }
  },

  async participantsUpdate({ id, participants, action }) {
    if (opts["self"]) return;
    if (global.isInit) return;
    const chat = db.data.chats[id] || {};
    if (!chat.welcome) return;
    if (!["add", "remove", "leave", "invite", "invite_v4"].includes(action)) return;

    const groupMetadata = await this.groupMetadata(id).catch(() => null);
    if (!groupMetadata) return;

    const isAdd = ["add", "invite", "invite_v4"].includes(action);
    for (const user of participants) {
      let jid = typeof user === "object" ? user.phoneNumber || user.id || user.jid || user : user;
      if (!jid || (!jid.includes("@s.whatsapp.net") && !jid.includes("@lid"))) continue;
      const text = (
        isAdd
          ? chat.sWelcome || this.welcome || "Selamat datang @user 👋"
          : chat.sBye || this.bye || "Selamat tinggal @user 👋"
      )
        .replace("@subject", groupMetadata.subject || "Group")
        .replace("@desc", groupMetadata.desc?.toString() || "")
        .replace("@user", "@" + jid.split("@")[0]);
      await this.sendMessage(id, { text, mentions: [jid] });
    }
  },

  async delete({ remoteJid, fromMe, id, participant }) {
    if (fromMe) return;
    const chats = Object.entries(conn.chats).find(([, data]) => data.messages?.[id]);
    if (!chats) return;
    const msg = JSON.parse(chats[1].messages[id]);
    const chat = global.db.data.chats[msg.key.remoteJid] || {};
    if (chat.delete) return;
    await this.reply(
      msg.key.remoteJid,
      `Terdeteksi @${participant.split`@`[0]} telah menghapus pesan\nUntuk mematikan fitur ini, ketik\n*.enable delete*`,
      msg,
      { mentions: [participant] }
    );
    this.copyNForward(msg.key.remoteJid, msg).catch((e) => console.log(e, msg));
  },
};

export default handlerModule;
// `delete` is a reserved word and can't be a named export; consumers reach it
// via the default export object (e.g. main.js: handlerModule.delete).
export const handler = handlerModule.handler;
export const participantsUpdate = handlerModule.participantsUpdate;
