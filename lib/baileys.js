// Baileys loader.
//
// Instead of hand-listing every export (which drifts out of sync and caused
// bugs like WAMessageStubType being aliased to fetchLatestBaileysVersion), we
// spread the whole module namespace so every current and future export is
// forwarded automatically. The only special case is makeWASocket, which some
// builds ship as the default export rather than a named one.

import * as latest from "baileys"; // baileys >= 7
import * as past from "baileys"; // baileys < 6 (same package here; kept for parity)

const baileys = latest.proto?.WebMessageInfo ? latest : past;

export const loadBaileys = async () => ({
  ...baileys,
  makeWASocket: baileys.makeWASocket || baileys.default,
});
