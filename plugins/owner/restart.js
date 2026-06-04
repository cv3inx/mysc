import __imp_child_process_56 from "child_process";
const handler = async function (m, { conn, isROwner, text }) {
  let { spawn } = __imp_child_process_56;
  if (!process.send) throw "Dont: node main.js\nDo: node index.js";
  if (global.conn.user.jid == conn.user.jid) {
    await m.reply("Sedang Merestart Bot...\nMohon tunggu sekitar 1 menit");
    process.send("reset");
  } else throw "_eeeeeiiittsssss..._";
};
export default {
  command: /^(srvrestart|restart)$/i,
  category: ["owner"],
  isROwner: true,
  help: ["restart"],
  handler,
};
