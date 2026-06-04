import os from "os";
import { performance } from "perf_hooks";
import osu from "node-os-utils";
const toMb = (bytes) => +(bytes / 1024 / 1024).toFixed(2);
const toGb = (bytes) => +(bytes / 1024 / 1024 / 1024).toFixed(2);
const handler = async function (m, { conn, command, usedPrefix, DevMode }) {
  try {
    let NotDetect = "Not Detect";
    let old = performance.now();
    // node-os-utils v2: monitors live on a createOSUtils() instance and return
    // { success, data } envelopes with byte-based values.
    let osInstance = osu.createOSUtils();
    let cpu = osInstance.cpu;
    let drive = osInstance.disk;
    let mem = osInstance.memory;
    let netstat = osInstance.network;
    let OS = os.platform();
    let cpuCore = cpu.count();
    let cpuModel = cpu.model();
    let cpuPer;
    let p1 = cpu
      .usage()
      .then((res) => {
        cpuPer = typeof res?.data === "number" ? res.data.toFixed(2) : (res?.data ?? NotDetect);
      })
      .catch(() => {
        cpuPer = NotDetect;
      });
    let driveTotal, driveUsed, drivePer;
    let p2 = drive
      .info()
      .then((res) => {
        let info = Array.isArray(res?.data) ? res.data[0] : res?.data;
        ((driveTotal = toGb(info.total.bytes) + " GB"),
          (driveUsed = toGb(info.used.bytes) + " GB"),
          (drivePer = info.usagePercentage + "%"));
      })
      .catch(() => {
        ((driveTotal = NotDetect), (driveUsed = NotDetect), (drivePer = NotDetect));
      });
    let ramTotal, ramUsed;
    let p3 = mem
      .info()
      .then((res) => {
        let info = res?.data ?? res;
        ((ramTotal = toMb(info.total.bytes)), (ramUsed = toMb(info.used.bytes)));
      })
      .catch(() => {
        ((ramTotal = NotDetect), (ramUsed = NotDetect));
      });
    let netsIn, netsOut;
    let p4 = netstat
      .inOut()
      .then((info) => {
        ((netsIn = (info?.total?.inputMb ?? 0) + " MB"),
          (netsOut = (info?.total?.outputMb ?? 0) + " MB"));
      })
      .catch(() => {
        ((netsIn = NotDetect), (netsOut = NotDetect));
      });
    await Promise.all([p1, p2, p3, p4]);
    await conn.reply(m.chat, `_Testing ${command}..._`, m);
    let _ramTotal = ramTotal + " MB";
    let neww = performance.now();
    var txt = `
*「 Status 」*
OS : *${OS}*
CPU Model : *${cpuModel}*
CPU Core : *${cpuCore} Core*
CPU : *${cpuPer}%*
Ram : *${ramUsed} / ${_ramTotal}(${/[0-9.+/]/g.test(ramUsed) && /[0-9.+/]/g.test(ramTotal) ? Math.round(100 * (ramUsed / ramTotal)) + "%" : NotDetect})*
Drive : *${driveUsed} / ${driveTotal} (${drivePer})*
Ping : *${Math.round(neww - old)} ms*
Internet IN : *${netsIn}*
Internet OUT : *${netsOut}*
`;
    conn.sendMessage(
      m.chat,
      {
        image: {
          url: "https://telegra.ph/file/ec8cf04e3a2890d3dce9c.jpg",
        },
        caption: txt,
        mentions: [m.sender],
      },
      {
        quoted: m,
      }
    );
    console.log(OS);
  } catch (e) {
    console.log(e);
    conn.reply(m.chat, Config.eror, m);
    if (DevMode) {
      for (let jid of Config.owner
        .map((v) => v.replace(/[^0-9]/g, "") + "@s.whatsapp.net")
        .filter((v) => v != conn.user.jid)) {
        conn.reply(
          jid,
          "Status.js error\nNo: *" +
            m.sender.split`@`[0] +
            "*\nCommand: *" +
            m.text +
            "*\n\n*" +
            e +
            "*",
          m
        );
      }
    }
  }
};
export default {
  command: /^(bot)?stat(us)?(bot)?$/i,
  category: ["info"],
  help: ["", "bot"].map((v) => "status" + v),
  handler,
};
function clockString(ms) {
  let h = Math.floor(ms / 3600000);
  let m = Math.floor(ms / 60000) % 60;
  let s = Math.floor(ms / 1000) % 60;
  console.log({
    ms,
    h,
    m,
    s,
  });
  return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(":");
}
