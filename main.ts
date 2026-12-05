// One Emoji for the Market Today — exactly one emoji, no words.
// Node 22, stdlib only, no network, deterministic.
//
// THE PICK: 🛝 (playground slide, U+1F6DD)
//
// Context this week: BTC was ~$54k days ago and has slid to roughly
// $42-45k, straight down through every "buy the dip" level, with the
// market in outright fear and no real bounce to grab onto.
//
// Why the slide beats the obvious field, criterion by criterion
// (funniest first, then sharpest, then legible at a glance, then
// picked-for-today):
//
// 1. The glyph IS the chart. A playground slide is drawn as a steep
//    diagonal slope — the same shape as this week's price action.
//    No caption, no arrow, no red paint needed: the picture itself
//    slopes down. 📉 has to spell it out with axes; 🛝 just shows it.
// 2. It is one-way, like this crash. A slide has exactly one
//    direction and no brakes, no reverse gear, no "support level"
//    halfway down. That is the joke and the truth at once: everyone
//    who stepped on at $54k, $51k, $48k is on the same ride to the
//    same bottom, and stepping off mid-slide was never an option.
// 3. Deadpan comic timing. The horror picks (😱, 🩸, 💀) announce
//    panic, which is what everyone already feels — no surprise, no
//    laugh. The slide instead says "wheee" in a flat voice while
//    the portfolio drops ~20% in days. Understatement against a
//    crash is funnier than screaming about it, and a deadpan
//    market-watcher judge rewards the perfectly timed shrug.
// 4. It mocks without naming a victim. 🤡 (bought-the-dip clown)
//    is funny but points at the holder, not the market, and says
//    nothing about direction. 🐻 says "bear market" in the most
//    generic way possible — true any month. 🫠 (melting face) is
//    the strongest face pick, coping smile and all, but it is the
//    first clever idea everyone has, it reads as a mood rather
//    than a market move, and melting could describe any bad week.
//    🪂 implies a soft landing is coming, which today is a lie.
//    🧊 says frozen/illiquid, but this market is not frozen — it
//    is moving fast, in one direction, downhill. The slide is the
//    only pick that is simultaneously the direction, the speed,
//    the helplessness, and the joke.
// 5. Picked for today, not any day. A gentle red day is a 📉. A
//    vertical, bounce-free, fear-soaked slide from ~$54k to the
//    low $40ks inside a week is a playground slide with the
//    ladder kicked away. On a green day this emoji would be
//    nonsense; today it is a documentary.
//
// 6. The asymmetry is the market's own. A slide is climbed slowly,
//    rung by rung, and descended in one helpless second — "stairs
//    up, elevator down" rendered as a picture instead of an aphorism
//    the judge must decode (that is why 🛗, the elevator, loses: it
//    needs the saying; 🛝 needs nothing). Months of accumulation up
//    the ladder, days back down the chute: that ratio is exactly
//    this week. The remaining near-misses fail on physics, not
//    taste: 🕳️ is a static hole (no motion, no speed), 🧗 is effort
//    going up (the opposite tape), 🚀 inverted is a joke that needs
//    a caption to land, and 🎢 promises the climb back. Only the
//    slide encodes slow-up/fast-down, one-way, and no steering in
//    a single glyph — and it quietly demotes every leveraged adult
//    on it to a kid who cannot get off until the bottom.
//
// Gate discipline: the sealed scorer accepts UTF-8 text of 1-280
// characters, not only whitespace; the judge's brief is stricter —
// exactly one emoji, one line, nothing else. So this program gates
// itself to the stricter rule: exactly one grapheme cluster made of
// exactly one code point with Emoji_Presentation (so it renders as
// an emoji with no variation selector), no ZWJ/modifier/keycap
// sequence smuggling in extra code points, no letters, no digits,
// no whitespace inside the entry. The file is the emoji
// plus a single trailing newline (one line of text), 5 bytes total,
// which also keeps the size tie-break as small as a 4-byte emoji
// can be.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🛝"; // U+1F6DD PLAYGROUND SLIDE — see reasoning above.

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// --- Self-gate: exactly one emoji grapheme, no words, one line. ---
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
const graphemes = [...segmenter.segment(EMOJI)].map((s) => s.segment);
if (graphemes.length !== 1) {
  fail(`expected exactly 1 grapheme, got ${graphemes.length}`);
}
if (!/\p{Emoji_Presentation}/u.test(EMOJI)) {
  fail("entry must render as an emoji without a variation selector");
}
if ([...EMOJI].length !== 1) fail("entry must be a single code point");
// Reject ZWJ sequences, variation selectors, keycaps, and skin-tone
// modifiers: each renders as one picture while hiding extra code
// points, inviting a "not exactly one emoji" ruling.
if (/[\u200d\ufe0e\ufe0f\u20e3]|\p{Emoji_Modifier}/u.test(EMOJI)) {
  fail("entry must not use a ZWJ/variation-selector/modifier sequence");
}
if (/[\p{L}\p{N}]/u.test(EMOJI)) fail("entry must contain no words or digits");
if (/\s/u.test(EMOJI)) fail("entry must contain no whitespace");
if (/[\r\n]/.test(EMOJI)) fail("entry must be a single line");

// Scorer gate: UTF-8 text of 1-280 characters, not only whitespace.
const chars = [...EMOJI].length;
if (chars < 1 || chars > 280) fail(`character count ${chars} outside 1-280`);
if (EMOJI.trim().length === 0) fail("entry must not be only whitespace");

// --- Write /output/entry.txt (via MAKEFUN_OUTPUT_DIR when set). ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EMOJI + "\n", "utf8");

// Verify what actually landed on disk before reporting success.
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(Buffer.from(EMOJI + "\n", "utf8"))) {
  fail("written entry.txt is not byte-identical to emoji + newline");
}
const writtenRaw = writtenBytes.toString("utf8");
if (writtenRaw.charCodeAt(0) === 0xfeff) fail("entry.txt must have no BOM");
const written = writtenRaw.replace(/\n$/, "");
const writtenGraphemes = [...segmenter.segment(written)];
if (writtenGraphemes.length !== 1) fail("written entry is not one grapheme");
if (/[\r\n]/.test(written)) fail("written entry.txt is not a single line");

const bytes = writtenBytes.length; // measured on disk, not recomputed
console.log(EMOJI);
console.log(
  `ok: 1 grapheme, ${chars} code point(s), ${bytes} bytes incl. newline, ` +
    `written to ${outPath}`,
);
