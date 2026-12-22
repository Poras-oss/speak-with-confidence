// Collects every English interface string passed to t("...") or tx("...") in the
// app, and checks each translation file against that list.
//
//   node scripts/extract-ui-strings.mjs          write src/i18n/keys.json, report gaps
//   node scripts/extract-ui-strings.mjs --check  exit 1 if any language is missing a string
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const UI_DIR = join(SRC, "i18n", "ui");
const KEYS_FILE = join(SRC, "i18n", "keys.json");
// The content pages have their own per-language files and are not part of this.
const SKIP = ["content", "routeTree.gen.ts", join("i18n", "ui")];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = relative(SRC, full);
    if (SKIP.some((s) => rel === s || rel.startsWith(s + "\\") || rel.startsWith(s + "/"))) continue;
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(full);
  }
  return out;
}

// t("...") or tx('...') with a plain string literal as the first argument.
const CALL = /(?<![\w.$])tx?\(\s*("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g;

const keys = new Map();
for (const file of walk(SRC)) {
  const text = readFileSync(file, "utf8");
  for (const match of text.matchAll(CALL)) {
    let value;
    try {
      // Both quote styles are valid JS string literals; evaluate the literal alone.
      value = Function(`"use strict"; return (${match[1]});`)();
    } catch {
      continue;
    }
    if (!value.trim()) continue;
    if (!keys.has(value)) keys.set(value, relative(ROOT, file).replace(/\\/g, "/"));
  }
}

const sorted = [...keys.keys()].sort((a, b) => a.localeCompare(b));
writeFileSync(KEYS_FILE, JSON.stringify(sorted, null, 2) + "\n");
console.log(`${sorted.length} interface strings written to src/i18n/keys.json`);

let missingTotal = 0;
if (existsSync(UI_DIR)) {
  for (const name of readdirSync(UI_DIR).filter((n) => n.endsWith(".json")).sort()) {
    const dict = JSON.parse(readFileSync(join(UI_DIR, name), "utf8"));
    const missing = sorted.filter((k) => !(k in dict) || !String(dict[k]).trim());
    const extra = Object.keys(dict).filter((k) => !keys.has(k));
    // A translation must keep every {placeholder} of its English string.
    const broken = sorted.filter((k) => {
      if (!(k in dict)) return false;
      const want = (k.match(/\{\w+\}/g) ?? []).sort().join();
      const got = (String(dict[k]).match(/\{\w+\}/g) ?? []).sort().join();
      return want !== got;
    });
    missingTotal += missing.length + broken.length;
    console.log(
      `${name}: ${missing.length} missing, ${broken.length} with wrong placeholders, ${extra.length} unused`,
    );
    for (const k of missing.slice(0, 5)) console.log(`   missing: ${k}`);
    for (const k of broken.slice(0, 5)) console.log(`   placeholders: ${k}`);
  }
}
if (process.argv.includes("--check") && missingTotal > 0) process.exit(1);
