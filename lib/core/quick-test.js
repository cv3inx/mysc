// Startup environment check: probe for the external binaries the bot relies on
// (ffmpeg/ffprobe/imagemagick/gm/find) and record availability on global.support.

import cp from "child_process";

// Resolve true if the binary exists (spawn didn't fail and didn't exit 127).
function probe(cmd, args = []) {
  return Promise.race([
    new Promise((resolve) => cp.spawn(cmd, args).on("close", (code) => resolve(code !== 127))),
    new Promise((resolve) => cp.spawn(cmd, args).on("error", () => resolve(false))),
  ]);
}

export async function quickTest(logger = console) {
  const [ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find] = await Promise.all([
    probe("ffmpeg"),
    probe("ffprobe"),
    probe("ffmpeg", [
      "-hide_banner",
      "-loglevel",
      "error",
      "-filter_complex",
      "color",
      "-frames:v",
      "1",
      "-f",
      "webp",
      "-",
    ]),
    probe("convert"),
    probe("magick"),
    probe("gm"),
    probe("find", ["--version"]),
  ]);

  const support = (global.support = { ffmpeg, ffprobe, ffmpegWebp, convert, magick, gm, find });
  Object.freeze(global.support);

  if (!support.ffmpeg) logger.warn("Please install ffmpeg for sending videos (pkg install ffmpeg)");
  if (support.ffmpeg && !support.ffmpegWebp)
    logger.warn("Stickers may not be animated without libwebp on ffmpeg");
  if (!support.convert && !support.magick && !support.gm)
    logger.warn("Stickers may not work without imagemagick (pkg install imagemagick)");

  return support;
}
