// Cuts a video clip into WebP frames for a scroll-scrubbed backdrop on the
// landing page, then registers it so the page picks it up.
//
//   node scripts/extract-sequence.mjs <clip.mp4> [slot] [--fps 24] [--crop 0.16] [--delogo x:y:w:h]
//
// slot defaults to "story" (the pinned "how it works" section).
// Needs ffmpeg and ffprobe on PATH. Output:
//   public/seq/<slot>/frames/f_001.webp         1600 px wide
//   public/seq/<slot>/frames-mobile/f_001.webp   960 px wide
//   src/components/landing/sequences.json        updated with the frame count
//
// --crop trims that fraction off every side before scaling. Use it for clips
// generated inside a border, so the border (and any corner watermark sitting in
// it) is cut away: --crop 0.16 keeps the middle 68% of the frame.
//
// --vf adds extra ffmpeg filters after the crop, for example to recolour a clip
// to the site palette (violet ribbons to cobalt):
//   --vf "format=gbrp,huesaturation=hue=-45:colors=b+m:strength=6"
//
// --delogo removes a watermark box, e.g. the Veo sparkle on 1080p clips:
//   --delogo 1680:840:120:120
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : undefined;
};
const fps = flag("--fps");
const delogo = flag("--delogo");
const crop = Number(flag("--crop") ?? 0);
const extraFilters = flag("--vf");
const [clip, slot = "story"] = args;

if (!clip) {
  console.error("Usage: node scripts/extract-sequence.mjs <clip.mp4> [slot] [--fps 24] [--crop 0.16] [--delogo x:y:w:h]");
  process.exit(1);
}
if (!(crop >= 0 && crop < 0.4)) {
  console.error("--crop must be a fraction between 0 and 0.4, for example 0.16.");
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slot)) {
  console.error("Slot must be lowercase letters, digits and dashes.");
  process.exit(1);
}

const outDir = join(root, "public", "seq", slot);
const filters = (width) =>
  [
    delogo && `delogo=x=${delogo.split(":")[0]}:y=${delogo.split(":")[1]}:w=${delogo.split(":")[2]}:h=${delogo.split(":")[3]}`,
    crop > 0 && `crop=trunc(iw*${1 - 2 * crop}/2)*2:trunc(ih*${1 - 2 * crop}/2)*2`,
    extraFilters,
    fps && `fps=${fps}`,
    `scale=${width}:-2`,
  ]
    .filter(Boolean)
    .join(",");

function extract(folder, width, quality) {
  const dir = join(outDir, folder);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  execFileSync(
    "ffmpeg",
    ["-loglevel", "error", "-y", "-i", clip, "-vf", filters(width), "-c:v", "libwebp", "-quality", String(quality), "-compression_level", "6", join(dir, "f_%03d.webp")],
    { stdio: "inherit" },
  );
  return readdirSync(dir).filter((f) => f.endsWith(".webp")).length;
}

const frames = extract("frames", 1600, 72);
const mobileFrames = extract("frames-mobile", 960, 68);
if (frames === 0 || frames !== mobileFrames) {
  console.error(`Frame extraction looks wrong (desktop ${frames}, mobile ${mobileFrames}).`);
  process.exit(1);
}
if (frames > 240) {
  console.warn(`${frames} frames is a lot to download. Consider --fps 12 or a shorter clip.`);
}

const registry = join(root, "src", "components", "landing", "sequences.json");
const current = JSON.parse(readFileSync(registry, "utf8"));
current[slot] = { dir: `/seq/${slot}/frames`, mobileDir: `/seq/${slot}/frames-mobile`, frames };
writeFileSync(registry, JSON.stringify(current, null, 2) + "\n");

console.log(`Wrote ${frames} frames to public/seq/${slot} and registered slot "${slot}".`);
