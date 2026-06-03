import * as simple from "./lib/simple.js";
import util from "util";
import { ensureUser, ensureChat, ensureMemgc } from "./lib/db.js";
import __imp_print_0 from "./lib/print.js";
import fs from "fs";
import chalk from "chalk";
import { fileURLToPath as __f2p } from "url";
import { dirname as __dn } from "path";
const __filename = __f2p(import.meta.url);
const __dirname = __dn(__filename);
const isNumber = (x) => typeof x === "number" && !isNaN(x);
const delay = (ms) => isNumber(ms) && new Promise((resolve) => setTimeout(resolve, ms));
const __default_1 = {
  async handler(chatUpdate) {
    if (global.db.data == null) await loadDatabase();
    this.msgqueque = this.msgqueque || [];
    // console.log(chatUpdate)
    if (!chatUpdate) return;
    // if (chatUpdate.messages.length > 2 || !chatUpdate.messages.length) return
    if (chatUpdate.messages.length > 1) console.log(chatUpdate.messages);
    let m = chatUpdate.messages[chatUpdate.messages.length - 1];
    if (!m) return;
    //console.log(JSON.stringify(m, null, 4))
    try {
      m = simple.smsg(this, m) || m;
      if (!m) return;
      // console.log(m)
      m.exp = 0;
      m.limit = false;
      try {
        // Apply schema defaults for the sender, the chat, and the per-group
        // member record. Field defaults live in lib/schema.js (single source
        // of truth); the fillers are in lib/db.js.
        await ensureUser(global.db.data, m.sender, this.getName.bind(this));
        ensureChat(global.db.data, m.chat);
        ensureMemgc(global.db.data, m.chat, m.sender);
      } catch (e) {
        console.error(e);
      }
      if (opts["nyimak"]) return;
      if (!m.fromMe && (opts["self"] || global.opts?.self)) {
        // When bot is in self mode, only allow owner's messages through
        const ownersList = (global.owner || []).map(
          (v) => String(v).replace(/[^0-9]/g, "") + "@s.whatsapp.net"
        );
        if (global.conn && global.conn.user && global.conn.user.jid)
          ownersList.push(global.conn.user.jid);
        if (!ownersList.includes(m.sender)) return;
      }
      if (opts["pconly"] && m.chat.endsWith("g.us")) return;
      if (opts["gconly"] && !m.chat.endsWith("g.us")) return;
      if (opts["swonly"] && m.chat !== "status@broadcast") return;
      if (typeof m.text !== "string") m.text = "";
      if (opts["queque"] && m.text) {
        this.msgqueque.push(m.id || m.key.id);
        await delay(this.msgqueque.length * 1000);
      }
      for (let name in global.plugins) {
        let plugin = global.plugins[name];
        if (!plugin) continue;
        if (plugin.disabled) continue;
        if (!plugin.all) continue;
        if (typeof plugin.all !== "function") continue;
        try {
          await plugin.all.call(this, m, chatUpdate);
        } catch (e) {
          if (typeof e === "string") continue;
          console.error(e);
        }
      }
      //if (m.id.startsWith('BAE5') && m.id.length === 16 || m.isBaileys && m.fromMe) return
      if (
        m.id.startsWith("3EB0") ||
        (m.id.startsWith("BAE5") && m.id.length === 16) ||
        (m.isBaileys && m.fromMe)
      )
        return;
      m.exp += Math.ceil(Math.random() * 10);
      let usedPrefix;
      let _user = global.db.data && global.db.data.users && global.db.data.users[m.sender];

      //let isROwner = [global.conn.user.jid, ...global.owner].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender)
      /**let isROwner = [global.conn.user.jid, ...global.owner]
              .map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net')
              .includes(
                m.sender.endsWith('@lid') 
                  ? conn.getJid(m.sender)?.replace(/[^0-9]/g, '') + '@s.whatsapp.net' 
                  : m.sender.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
              );**/
      let isROwner = [global.conn.user.jid, ...(global.owner || [])]
        .filter((v) => v != null)
        .map((v) => String(v).replace(/[^0-9]/g, "") + "@s.whatsapp.net")
        .includes(
          m.sender.endsWith("@lid")
            ? (conn.getJid(m.sender) || m.sender).replace(/[^0-9]/g, "") + "@s.whatsapp.net"
            : m.sender.replace(/[^0-9]/g, "") + "@s.whatsapp.net"
        );
      let isOwner = isROwner || m.fromMe;
      let isMods =
        isOwner ||
        global.mods.map((v) => v.replace(/[^0-9]/g, "") + "@s.whatsapp.net").includes(m.sender);
      let isPrems =
        isROwner || db.data.users[m.sender].premiumTime > 0 || db.data.users[m.sender].premium;
      const groupMetadata =
        (m.isGroup
          ? (conn.chats[m.chat] || {}).metadata ||
            (await this.groupMetadata(m.chat).catch((_) => null))
          : {}) || {};
      const participants = (m.isGroup ? groupMetadata.participants : []) || [];
      const user = participants.find((u) => (u.jid || u.phoneNumber || u.id) === m.sender) || {};
      const bot =
        participants.find((u) => (u.jid || u.phoneNumber || u.id) === this.user.jid) || {};
      const isRAdmin = user?.admin === "superadmin" || false;
      const isAdmin = isRAdmin || user?.admin === "admin" || false;
      const isBotAdmin = bot?.admin === "admin" || bot?.admin === "superadmin" || false;
      for (let name in global.plugins) {
        let plugin = global.plugins[name];
        if (!plugin) continue;
        if (plugin.disabled) continue;
        if (!opts["restrict"])
          if (plugin.category && plugin.category.includes("admin")) {
            // global.dfail('restrict', m, this)
            continue;
          }
        const str2Regex = (str) => str.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&");
        let _prefix = plugin.customPrefix
          ? plugin.customPrefix
          : conn.prefix
            ? conn.prefix
            : global.prefix;
        let match = (
          _prefix instanceof RegExp // RegExp Mode?
            ? [[_prefix.exec(m.text), _prefix]]
            : Array.isArray(_prefix) // Array?
              ? _prefix.map((p) => {
                  let re =
                    p instanceof RegExp // RegExp in Array?
                      ? p
                      : new RegExp(str2Regex(p));
                  return [re.exec(m.text), re];
                })
              : typeof _prefix === "string" // String?
                ? [[new RegExp(str2Regex(_prefix)).exec(m.text), new RegExp(str2Regex(_prefix))]]
                : [[[], new RegExp()]]
        ).find((p) => p[1]);
        if (typeof plugin.before === "function")
          if (
            await plugin.before.call(this, m, {
              match,
              conn: this,
              participants,
              groupMetadata,
              user,
              bot,
              isROwner,
              isOwner,
              isAdmin,
              isBotAdmin,
              isPrems,
              chatUpdate,
            })
          )
            continue;
        if (typeof plugin !== "function") continue;
        if ((usedPrefix = (match[0] || "")[0])) {
          let noPrefix = m.text.replace(usedPrefix, "");
          let [command, ...args] = noPrefix.trim().split` `.filter((v) => v);
          args = args || [];
          let _args = noPrefix.trim().split` `.slice(1);
          let text = _args.join` `;
          command = (command || "").toLowerCase();
          let fail = plugin.fail || global.dfail; // When failed
          let isAccept =
            plugin.command instanceof RegExp // RegExp Mode?
              ? plugin.command.test(command)
              : Array.isArray(plugin.command) // Array?
                ? plugin.command.some((cmd) =>
                    cmd instanceof RegExp // RegExp in Array?
                      ? cmd.test(command)
                      : cmd === command
                  )
                : typeof plugin.command === "string" // String?
                  ? plugin.command === command
                  : false;
          if (!isAccept) continue;
          m.plugin = name;
          if (m.chat in global.db.data.chats || m.sender in global.db.data.users) {
            let chat = global.db.data.chats[m.chat];
            let user = global.db.data.users[m.sender];
            if (
              name != "group-modebot.js" &&
              name != "owner-unbanchat.js" &&
              name != "owner-exec.js" &&
              name != "owner-exec2.js" &&
              name != "tool-delete.js" &&
              (chat?.isBanned || chat?.mute)
            )
              return;
            if (name != "unbanchat.js" && chat && chat.isBanned) return; // Except this
            if (name != "unbanuser.js" && user && user.banned) return;
            if (m.isGroup) {
              chat.memgc[m.sender].command++;
              chat.memgc[m.sender].commandTotal++;
              chat.memgc[m.sender].lastCmd = Date.now();
            }
            user.command++;
            user.commandTotal++;
            user.lastCmd = Date.now();
          }
          if (plugin.rowner && plugin.owner && !(isROwner || isOwner)) {
            // Both Owner
            fail("owner", m, this);
            continue;
          }
          if (plugin.rpg && !global.db.data.chats[m.chat].rpg) {
            // rpg
            fail("rpg", m, this);
            continue;
          }
          if (plugin.nsfw && !global.db.data.chats[m.chat].nsfw) {
            // nsfw
            fail("nsfw", m, this);
            continue;
          }
          if (plugin.rowner && !isROwner) {
            // Real Owner
            fail("rowner", m, this);
            continue;
          }
          if (plugin.owner && !isOwner) {
            // Number Owner
            fail("owner", m, this);
            continue;
          }
          if (plugin.mods && !isMods) {
            // Moderator
            fail("mods", m, this);
            continue;
          }
          if (plugin.premium && !isPrems) {
            // Premium
            fail("premium", m, this);
            continue;
          }
          if (plugin.group && !m.isGroup) {
            // Group Only
            fail("group", m, this);
            continue;
          } else if (plugin.botAdmin && !isBotAdmin) {
            // You Admin
            fail("botAdmin", m, this);
            continue;
          } else if (plugin.admin && !isAdmin) {
            // User Admin
            fail("admin", m, this);
            continue;
          }
          if (plugin.private && m.isGroup) {
            // Private Chat Only
            fail("private", m, this);
            continue;
          }
          if (plugin.register == true && _user.registered == false) {
            // Butuh daftar?
            fail("unreg", m, this);
            continue;
          }
          m.isCommand = true;
          let xp = "exp" in plugin ? parseInt(plugin.exp) : 17; // XP Earning per command
          if (xp > 200)
            m.reply("Ngecit -_-"); // Hehehe
          else m.exp += xp;
          if (!isPrems && plugin.limit && global.db.data.users[m.sender].limit < plugin.limit * 1) {
            this.reply(
              m.chat,
              `Limit anda habis, silahkan beli melalui *${usedPrefix}buy* atau beli di *${usedPrefix}shop*`,
              m
            );
            continue; // Limit habis
          }
          if (plugin.level > _user.level) {
            this.reply(
              m.chat,
              `diperlukan level ${plugin.level} untuk menggunakan perintah ini. Level kamu ${_user.level}\m gunakan .levelup untuk menaikan level!`,
              m
            );
            continue; // If the level has not been reached
          }
          let extra = {
            match,
            usedPrefix,
            noPrefix,
            _args,
            args,
            command,
            text,
            conn: this,
            participants,
            groupMetadata,
            user,
            bot,
            isROwner,
            isOwner,
            isAdmin,
            isBotAdmin,
            isPrems,
            chatUpdate,
          };
          try {
            await plugin.call(this, m, extra);
            if (!isPrems) m.limit = m.limit || plugin.limit || false;
          } catch (e) {
            // Error occured
            m.error = e;
            console.error(e);
            if (e) {
              let text = util.format(e);
              for (let key of Object.values(APIKeys))
                text = text.replace(new RegExp(key, "g"), "#HIDDEN#");
              if (e.name)
                for (let jid of owner
                  .map((v) => v.replace(/[^0-9]/g, "") + "@s.whatsapp.net")
                  .filter((v) => v != this.user.jid)) {
                  let data = (await this.onWhatsApp(jid))[0] || {};
                  if (data.exists)
                    //m.reply(`*Plugin:* ${m.plugin}\n*Sender:* @${m.sender.split`@`[0]}\n*Chat:* ${m.chat}\n*Chat Name:* ${await this.getName(m.chat)}\n*Command:* ${usedPrefix}${command} ${args.join(' ')}\n\n\`\`\`${text}\`\`\``.trim(), data.jid, { mentions: [m.sender] })
                    console.error(
                      `Plugin:${m.plugin} | Sender:@${m.sender.split("@")[0]} | Chat:${m.chat} | ChatName:${await this.getName(m.chat)} | Command:${usedPrefix}${command} ${args.join(" ")} | Error:${text}`
                    );
                }
              m.reply(text);
            }
          } finally {
            // m.reply(util.format(_user))
            if (typeof plugin.after === "function") {
              try {
                await plugin.after.call(this, m, extra);
              } catch (e) {
                console.error(e);
              }
            }
            if (m.limit) m.reply(+m.limit + " Limit terpakai");
          }
          break;
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      //conn.sendPresenceUpdate('composing', m.chat) // kalo pengen auto vn hapus // di baris dekat conn
      //console.log(global.db.data.users[m.sender])
      let user,
        stats = global.db.data.stats;
      if (m) {
        if (m.sender && (user = global.db.data.users[m.sender])) {
          user.exp += m.exp;
          user.limit -= m.limit * 1;
        }
        let stat;
        if (m.plugin) {
          let now = +new Date();
          if (m.plugin in stats) {
            stat = stats[m.plugin];
            if (!isNumber(stat.total)) stat.total = 1;
            if (!isNumber(stat.success)) stat.success = m.error != null ? 0 : 1;
            if (!isNumber(stat.last)) stat.last = now;
            if (!isNumber(stat.lastSuccess)) stat.lastSuccess = m.error != null ? 0 : now;
          } else
            stat = stats[m.plugin] = {
              total: 1,
              success: m.error != null ? 0 : 1,
              last: now,
              lastSuccess: m.error != null ? 0 : now,
            };
          stat.total += 1;
          stat.last = now;
          if (m.error == null) {
            stat.success += 1;
            stat.lastSuccess = now;
          }
        }
      }
      try {
        __imp_print_0(m, this);
      } catch (e) {
        console.log(m, m.quoted, e);
      }
      if (opts["autoread"]) await this.readMessages([m.key]);
    }
  },
  async participantsUpdate({ id, participants, action }) {
    if (opts["self"]) return;
    if (global.isInit) return;
    let chat = db.data.chats[id] || {};
    let text = "";
    switch (action) {
      case "add":
      case "remove":
      case "leave":
      case "invite":
      case "invite_v4":
        if (chat.welcome) {
          let groupMetadata = await this.groupMetadata(id).catch(() => null);
          if (!groupMetadata) break;
          for (let user of participants) {
            let jid = user;
            if (typeof user === "object") {
              jid = user.phoneNumber || user.id || user.jid || user;
            }
            if (!jid || (!jid.includes("@s.whatsapp.net") && !jid.includes("@lid"))) continue;
            const isAdd = ["add", "invite", "invite_v4"].includes(action);
            text = (
              isAdd
                ? chat.sWelcome || this.welcome || "Selamat datang @user 👋"
                : chat.sBye || this.bye || "Selamat tinggal @user 👋"
            )
              .replace("@subject", groupMetadata.subject || "Group")
              .replace("@desc", groupMetadata.desc?.toString() || "")
              .replace("@user", "@" + jid.split("@")[0]);
            await this.sendMessage(id, {
              text,
              mentions: [jid],
            });
          }
        }
        break;
      // case 'promote':
      // text = (chat.sPromote || this.spromote || conn.spromote || '@user ```is now Admin```')
      // case 'demote':
      // if (!text) text = (chat.sDemote || this.sdemote || conn.sdemote || '@user ```is no longer Admin```')
      // text = text.replace('@user', '@' + participants[0].split('@')[0])
      // if (chat.detect) this.sendMessage(id, { text }, { mentions: [participants[0]] })
      // break
    }
  },
  async delete({ remoteJid, fromMe, id, participant }) {
    if (fromMe) return;
    let chats = Object.entries(conn.chats).find(
      ([user, data]) => data.messages && data.messages[id]
    );
    if (!chats) return;
    let msg = JSON.parse(chats[1].messages[id]);
    let chat = global.db.data.chats[msg.key.remoteJid] || {};
    if (chat.delete) return;
    await this.reply(
      msg.key.remoteJid,
      `
Terdeteksi @${participant.split`@`[0]} telah menghapus pesan
Untuk mematikan fitur ini, ketik
*.enable delete*
`.trim(),
      msg,
      {
        mentions: [participant],
      }
    );
    this.copyNForward(msg.key.remoteJid, msg).catch((e) => console.log(e, msg));
  },
};
export default __default_1;
export const handler = __default_1.handler;
export const participantsUpdate = __default_1.participantsUpdate;
global.dfail = (type, m, conn) => {
  let msg = {
    rowner: "Perintah ini hanya dapat digunakan oleh _*OWWNER!1!1!*_",
    owner: "Perintah ini hanya dapat digunakan oleh _*Owner Bot*_!",
    mods: "Perintah ini hanya dapat digunakan oleh _*Moderator*_ !",
    premium: "Perintah ini hanya untuk member _*Premium*_ !",
    rpg: "Fitur RPG Dimatikan Oleh Admin\n\n> ketik *.enable rpg* agar dapat akses fitur rpg",
    nsfw: "Fitur NSFW Dimatikan Oleh Admin\n\n> ketik *.enable nsfw* agar dapat akses fitur NSFW",
    group: "Perintah ini hanya dapat digunakan di grup!",
    private: "Perintah ini hanya dapat digunakan di Chat Pribadi!",
    admin: "Perintah ini hanya untuk *Admin* grup!",
    botAdmin: "Jadikan bot sebagai *Admin* untuk menggunakan perintah ini!",
    unreg:
      "Silahkan daftar untuk menggunakan fitur ini dengan cara mengetik:\n\n*#daftar nama.umur*\n\nContoh: *#daftar Mansur.16*",
    restrict: "Fitur ini di *disable*!",
  }[type];
  if (msg) return m.reply(msg);
};
// NOTE: the previous self-watch/hot-reload of handler.js (require.cache based)
// was removed during the ESM migration — ES modules cannot be re-required.
