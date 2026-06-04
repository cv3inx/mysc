import cp from "child_process";
import { promisify } from "util";
let exec = promisify(cp.exec).bind(cp);
const handler = async function (m, { conn }) {
  await conn.reply(m.chat, `Please Wait`, m);
  let o;
  try {
    o = await exec("cd && du -h --max-depth=1");
  } catch (e) {
    o = e;
  } finally {
    let { stdout, stderr } = o;
    if (stdout.trim()) m.reply(stdout);
    if (stderr.trim()) m.reply(stderr);
  }
};
export default {
  command: /^(disk)$/i,
  category: ["info"],
  isPremium: false,
  help: ["disk"],
  handler,
};
