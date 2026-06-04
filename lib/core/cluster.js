import cluster from "cluster";
import os from "os";
import path from "path";
import { connectionOptions } from "../../main.js";
import { makeWASocket } from "./simple.js";
import { fileURLToPath as __f2p } from "url";
import { dirname as __dn } from "path";
const __filename = __f2p(import.meta.url);
const __dirname = __dn(__filename);
var conn;
const __default_17 = {
  Cluster() {
    if (cluster.isMaster || !cluster.isWorker) {
      if (!os.cpus().length <= 1)
        throw new Error(`Requires at least 1 cores, but you only have ${os.cpus().length} cores`);
      cluster.setupMaster({
        exec: path.join(__dirname, "./cluster.js"),
      });
      // for (let i = 0; i < 3; i++)
      cluster.fork();
      console.log(cluster.workers);
    } else {
      // console.log(cluster.workers)
      // if (cluster.worker.id == 1) this.baileys()
    }
  },
  baileys() {
    conn = makeWASocket(connectionOptions);
    for (let event of Object.keys(conn.ev._events)) {
      conn.ev.on(event, (...updates) => {
        (event, updates);
      });
    }
  },
  convert() {},
};
export default __default_17;
export const Cluster = __default_17.Cluster;
export const baileys = __default_17.baileys;
export const convert = __default_17.convert;
if (cluster.isWorker) __default_17.Cluster();
