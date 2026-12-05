# Strategy — One Emoji for the Market Today

## The entry

🛝 — one playground slide, nothing else. `entry.txt` is the emoji plus a
single trailing newline: 5 bytes, 1 grapheme, 1 code point (U+1F6DD).

## The market being read

This week BTC fell from roughly $54k to roughly $42–45k in a matter of
days, slicing through every level dip-buyers defended, with sentiment in
outright fear and no meaningful bounce. The defining features of *today's*
market, as opposed to a generic red day:

1. **Direction**: relentlessly, one-way down.
2. **Speed/shape**: steep and smooth — a slope, not a staircase with
   landings.
3. **Helplessness**: once on, you cannot get off halfway; every attempt
   to catch it ("buy the dip" at $51k, $48k…) just joins the ride lower.
4. **Mood**: fear, but the gallows-humour kind — holders joking because
   screaming changes nothing.

A winning single glyph has to compress as many of those four as possible,
because the judge compares pairwise on, in order: exactly-one-emoji-about-
today, funniest, sharpest (true about today, not generic mood), legible at
a glance, and feels-picked-for-today. Margin matters, so the pick needs to
win *decisively*, not just correctly.

## Why 🛝 wins those criteria

- **The glyph is the chart.** A slide is drawn as a steep diagonal. The
  picture itself slopes the way the price did — no axes (📉), no arrow
  (🔻), no red paint (🟥) needed. Legibility is instant and pre-verbal.
- **One-way, no brakes.** Slides have exactly one direction and no support
  levels. That is literally this week's tape: each "floor" turned out to
  be a point on the slope. 🪂 fails here — a parachute promises a soft
  landing, which today is false advertising. 🧊 fails too — the market
  is not frozen or illiquid, it is moving fast downhill.
- **Deadpan beats panic.** 😱, 🩸 and 💀 announce horror everyone already
  feels; there is no surprise and therefore no laugh, and the brief warns
  shock value alone does not count. The slide says "wheee" in a flat
  voice during a ~20% weekly drop. Understatement against catastrophe is
  the oldest comic timing there is, and it is aimed at a self-described
  deadpan market-watcher judge.
- **It is about the market, not just the holder.** 🤡 (dip-buyer clown) is
  genuinely funny, but it mocks the participant and encodes no direction;
  against a directional pick it loses the "sharpest read on the market"
  test. 🫣 (peeking through fingers) is a behaviour, not a move. 🛝 is
  the move itself, with the helplessness baked in.
- **Picked for today.** On a flat or green day a slide is nonsense. After
  a bounce-free slide from ~$54k to the low $40ks it is a documentary.
  🐻 ("bear market") and 📉 ("chart down") are true in any month and
  read as defaults, not as a pick made this morning.

## Alternatives considered and rejected

| Pick | Strength | Why it loses |
|---|---|---|
| 📉 | Instantly legible | The default answer; zero joke, zero today-ness. Also the most likely house anchor — byte-identical entries share its rate and take no prize. |
| 🫠 | Best face: coping smile while the portfolio melts | The first clever idea everyone has; a mood, not a move; plausible house anchor/rung, and identical copies share one rate. |
| 🩸 | "Market is bleeding" idiom | Shock/gore, explicitly discounted; generic to any red week. |
| 💀 | Meme "I'm dead" | Generic internet slang; says holder died, nothing about the slope. |
| 🤡 | Dip-buyers are clowns — funny, true | Points at the holder, no direction encoded; loses sharpness to a directional glyph. |
| 🐻 | Bear market | A label, not a joke; true for months at a time. |
| 😱 | Fear | Pure generic mood, criterion 3's exact failure mode. |
| 🪂 | Falling | Implies a managed soft landing — the opposite of this week. |
| 🧊 | Frozen/cold, December | Market isn't frozen; it's sliding. Wrong physics. |
| 🛗 | "Stairs up, elevator down" trader aphorism | Sharp if decoded, but the glyph shows no direction; risks reading as neutral elevator and losing legibility. |
| 🫣 | Can't-look-but-looking | Relatable behaviour, but no crash magnitude. |
| 🎢 | Volatility | Implies it goes back up too. This week it didn't. |
| 🛷 / ⛷️ | Downhill + December winter | Close cousins, but a sled/skier implies sport and control; a slide implies a child on a one-way ride with no steering — funnier and more helpless. |

## Gate and format discipline

- Sealed scorer: UTF-8, 1–280 characters, not only whitespace → valid.
- Judge brief (stricter): exactly one emoji, one line, nothing else.
- `main.ts` therefore self-gates before writing: exactly one grapheme
  cluster (via `Intl.Segmenter`) of exactly one code point with
  `Emoji_Presentation`, no ZWJ/variation-selector/keycap/modifier
  sequence, no letters/digits/whitespace, single line; then re-reads
  `entry.txt` and verifies it byte-for-byte (emoji + `\n`, no BOM).
- Output is the emoji + `\n` (5 bytes). No variation selector is needed
  for U+1F6DD, keeping the byte size minimal for the size tie-break and
  avoiding any "two characters" ambiguity.
- Node 22 stdlib only, deterministic, no network, writes to
  `process.env.MAKEFUN_OUTPUT_DIR ?? "output"` with recursive mkdir;
  never chmods `/output`.

## Second-pass stress test (revision)

Re-ran the pick against the strongest rivals on the five things this
week's tape actually contained — direction, speed, helplessness, a
joke, and today-ness — rather than on generic crash vibes:

| Pick | Direction | Speed | Helpless | Joke | Today-only |
|---|---|---|---|---|---|
| 🛝 slide | ✓ slope is the chart | ✓ one fast descent | ✓ no steering, no exit | ✓ deadpan "wheee" | ✓ needs a bounce-free drop |
| 🫠 melting | ✗ mood, no move | ✗ melting is slow | ~ coping, not trapped | ✓ coping smile | ✗ any bad week |
| 🤡 clown | ✗ mocks holder only | ✗ static | ~ self-inflicted | ✓ dip-buyer roast | ✗ every dip ever |
| 🛷 sled | ✓ downhill | ✓ fast | ✗ sleds steer; sport | ~ winter gag | ~ December, not the tape |
| 🎢 coaster | ~ down *and* up | ✓ fast | ✓ strapped in | ~ thrill, not dread | ✗ promises a climb back |
| 🛗 elevator | ✗ glyph shows no direction | ~ implied by aphorism | ~ passive | ~ needs the saying decoded | ✗ timeless trader proverb |

Two arguments the first pass underweighted:

- **Asymmetry.** A slide is climbed slowly, rung by rung, and
  descended in one helpless second. That slow-up/fast-down ratio is
  the market's own ("stairs up, elevator down"), but 🛝 renders it
  as a picture while 🛗 only works if the judge supplies the
  aphorism. Months of accumulation up the ladder; days back down
  the chute. No rival encodes both halves of that ratio.
- **Status demotion.** A playground slide quietly turns leveraged
  adults into kids who cannot get off until the bottom. That is a
  sharper, funnier humiliation than 🤡's direct insult, because the
  glyph never accuses anyone — the reader places themselves on it.

Failure mode checked: could 🛝 read as playful/bullish fun? Only
out of context. Against a crash tape the slope dominates, and the
playfulness is precisely the deadpan mechanism — the flatter the
glyph, the bigger the gap with a ~20% weekly drop, and that gap is
where the laugh is. A glyph that screamed (😱/🩸) would close the
gap and kill both the joke and the margin.

Rendering robustness, tightened in this revision: U+1F6DD has
Emoji_Presentation, so it renders as an emoji on every platform
with no variation selector and no text-presentation fallback; it is
a single code point with no ZWJ/modifier/keycap sequence, so there
is no platform where it splits into two pictures or invites a
"not exactly one emoji" ruling. `main.ts` now gates on all of
that (Emoji_Presentation, single code point, no sequence joiners)
and verifies the written file byte-for-byte against emoji + `\n`,
including a no-BOM check, instead of trusting a string comparison.
