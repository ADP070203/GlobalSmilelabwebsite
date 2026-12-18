# Typography

Owner: Typography Expert. To be merged into `DESIGN.md` under "Typography". Nothing here overrides the palette, the contrast table or the motion rules; where this document needs something from them it cites them.

**How the widths in this document were obtained.** No browser render was available. Every pixel figure below is the sum of the real glyph advance widths read from the Onest variable font file (`ofl/onest/Onest[wght].ttf` from the Google Fonts repository), instanced at the stated weight, with kerning ignored and with no credit taken for negative letter spacing. Real rendering will therefore be equal or slightly narrower. Average advance per character in running Dutch text: **0.475 em at weight 400, 0.479 em at weight 500**. Dutch compound words run much wider than the average (for example "woonzorgcentrum" is 0.575 em per character), so word widths are always given individually, never derived from the average.

Reference viewport: 390 px wide with 24 px side margins, so **342 px** of content width. Card inner width is assumed to be 294 px (342 minus 24 px padding each side); the Layout Expert may change this and section 3 says what happens if it does.

---

## 1. Font choice

**One family: Onest, variable, weights 400, 500 and 600 in use.** No second family, no display face, no italics.

### Why Onest

| Property (measured from the font file) | Onest | Inter | Figtree | Atkinson Hyperlegible Next |
|---|---|---|---|---|
| x-height / cap height (em) | 0.527 / 0.707 | 0.546 / 0.728 | 0.500 / 0.700 | 0.496 / 0.668 |
| Average advance, Dutch text, weight 400 | 0.475 em | 0.481 em | 0.453 em | 0.446 em |
| "woonzorgcentrum" width | 8.57 em | 8.67 em | 8.27 em | 7.88 em |
| Tabular figures (`tnum`) | yes, 0.672 em, with a tabular colon | yes | yes | yes |
| Zero | plain | plain | plain | **slashed, no plain alternate** |
| Variable weight axis | 100 to 900 | 100 to 900 (plus optical size) | 300 to 900 | 200 to 800 |

- **Onest (chosen).** Open apertures on a, c, e and s, a generous x-height (0.527), round calm forms that read as a person speaking plainly rather than as a user interface. It is already the practice's typeface, so returning patients see continuity. It has true tabular figures and a tabular colon, which the phone number and hours need. One variable file covers every weight.
- **Inter (rejected).** Technically the safest, marginally larger x-height. Rejected because it is the default voice of software products; it would make a dental practice sound like a dashboard, and it is slightly wider than Onest, which is the wrong direction for Dutch compounds.
- **Atkinson Hyperlegible Next (rejected, with regret).** The best letter differentiation of the four (distinct I, l and 1) and the narrowest. Rejected for one concrete reason: its zero is slashed with no plain alternate, and this site sets "+32 3 216 03 08" and "09:00–18:00" very large. Four slashed zeros at 56 px read as a technical readout, not as a calm practice. Its smaller x-height also undoes part of its advantage at body size.
- **Figtree (rejected).** Friendly and compact, but smaller x-height than Onest and no continuity argument. No reason to switch.

**Known weakness of Onest, accepted:** capital I and lowercase l are near-identical bars (87 and 85 units wide, same height). In Dutch and English words this is harmless because context disambiguates. Rule that follows: never set isolated codes, reference numbers or passwords in this face without surrounding words. The font's `ss01` set gives a tailed l but also swaps a, f, g, t and y, which changes the voice; **do not enable `ss01`, `ss02` or `salt`.**

### Loading specification

| Setting | Value |
|---|---|
| Loader | `next/font/google`, family export **`Onest`** |
| Weight | omit the `weight` option (loads the variable font, axis `wght` 100 to 900) |
| Weights actually used | 400, 500, 600. Nothing else. |
| Style | `normal` only. Onest has no italic. |
| Subsets | `['latin']` only. It covers all Dutch and Portuguese accents (é, ë, ï, ö, ü, ã, ç), the en dash, non-breaking space and narrow non-breaking space. Do not add `latin-ext` or the Cyrillic subsets. |
| `display` | `'swap'` |
| `preload` | `true` (default) |
| `adjustFontFallback` | `true` (default). Next generates a metric-adjusted fallback face automatically. |
| `variable` | `'--font-onest'`, applied on `<html>` |
| `fallback` | `['Arial', 'Helvetica Neue', 'Helvetica', 'sans-serif']` |

Expect a single latin woff2 file; confirm its size in the build output (it should be a few tens of kilobytes). If it is unexpectedly large, the fix is to restrict the `weight` option to `['400','500','600']` and compare, not to add a second family.

### Fallback and layout shift

Next's automatic fallback handles this. If it ever has to be written by hand, these are the values measured against Arial for Dutch text:

| Descriptor on the fallback `@font-face` (source `local("Arial")`) | Value |
|---|---|
| `size-adjust` | 105% (106% if tuned for weight 500 headings) |
| `ascent-override` | 92% |
| `descent-override` | 29% |
| `line-gap-override` | 0% |

Additional rules:

- `font-synthesis: none` on `html`. There is no italic and no weight outside the axis; the browser must never fake an oblique or a bold. Emphasis inside a sentence is weight 500, never italics.
- Every role has a unitless line height, so line boxes do not change when the font swaps.
- The by-line headline split (section 6) waits for the font, so a swap can never leave lines split at the fallback's break points.

---

## 2. Type scale

Fluid roles interpolate linearly between 390 px and 1440 px and are clamped outside that range. All clamp expressions mix `rem` and `vw`, so browser zoom and user font-size settings still work.

| Role | 390 px | 768 px | 1440 px | `font-size` | Line height | Letter spacing | Weight | Max line length |
|---|---|---|---|---|---|---|---|---|
| `display` | 40 | 54 | 80 | `clamp(2.25rem, 1.5714rem + 3.8095vw, 5rem)` | 1.1 | -0.015em | 500 | 22 characters (`max-width: 11em`) |
| `h1` | 30 | 39 | 56 | `clamp(1.75rem, 1.2714rem + 2.4762vw, 3.5rem)` | 1.15 | -0.015em | 500 | 28 characters (`14em`) |
| `h2` | 26 | 31 | 40 | `clamp(1.5rem, 1.3rem + 1.3333vw, 2.5rem)` | 1.2 | -0.01em | 500 (400 for scroll story beats) | 36 characters (`18em`) |
| `h3` | 22 | 24 | 28 | `clamp(1.375rem, 1.2357rem + 0.5714vw, 1.75rem)` | 1.25 | -0.005em | 500 | 30 characters (`15em`) |
| `lead` | 21 | 23 | 26 | `clamp(1.3125rem, 1.1964rem + 0.4762vw, 1.625rem)` | 1.45 | 0 | 400 | 52 characters (`25em`) |
| `body` | 18 | 19 | 20 | `clamp(1.125rem, 1.0786rem + 0.1905vw, 1.25rem)` | 1.6 | 0 | 400 | 66 characters (`31em`) |
| `small` | 16 | 16 | 16 | `1rem` | 1.5 | 0.005em | 400 (500 on dark) | 70 characters (`33em`) |
| `label` | 15 | 15 | 15 | `0.9375rem` | 1.3 | 0.01em | 500 | one line, no wrap |
| `button` | 17 | 17 | 17 | `1.0625rem` | 1 | 0 | 600 | one line, no wrap |
| `numeric` | 30 | 39 | 56 | same expression as `h1` | 1.1 | 0 | 500 | one line, no wrap |

Notes on the table:

- **Smallest size anywhere is 15 px** (`label`). Nothing may go below it; the hard floor of 14 px in the brief is never reached. Legal links in the footer are `small` (16 px).
- **Set maximum line length in `em`, not `ch`.** In Onest the `ch` unit is the width of the zero (0.665 em), about 1.4 times the average letter. `max-width: 66ch` would give roughly 92 characters per line. The `em` values in the table are the correct ones.
- Below 390 px the fluid roles keep shrinking to their clamp minimum (display 36, h1 28, h2 24). This is what keeps the longest Dutch words inside a 320 px screen (section 3).
- All headings are sentence case. No uppercase transform exists in this system, for any role.

### Where each role is used

| Role | Used for |
|---|---|
| `display` | The hero headline only. Never for any other string (see section 3 for why). |
| `h1` | One section heading per section. The mobile care statement sentence. |
| `h2` | Scroll story beat sentences (weight 400). Sub-headings inside a section. |
| `h3` | Treatment card names, dentist names, contact sub-headings (address, hours). |
| `lead` | The supporting line under a headline; the paragraph in the mobile care section. |
| `body` | All other running text, card sentences, the hours table, address, email, placeholder labels. |
| `small` | Footer text, legal links, captions, "Tandarts" under a name. |
| `label` | Part labels in the story (Kroon, Opbouw, Schroef), "Voor" / "Na", the "1 / 4" indicator, header navigation links, "NL / EN", the static "scroll" line. |
| `button` | All three button types. In the mobile header only, the Book button label may drop to 16 px (see section 3, buttons). |
| `numeric` | The phone number where it is set large (mobile care, contact). |

Decorative initials in portrait placeholders (CV, TO, VC): weight 500, `clamp(6rem, 4rem + 8vw, 10rem)`, letter spacing -0.02em, line height 1. Decorative only, as already specified in DESIGN.md section 9.

---

## 3. Dutch handling

### Language attributes

| Element | Attribute |
|---|---|
| `<html>` in Dutch | `lang="nl"` (plain `nl`, so every browser finds its Dutch hyphenation dictionary; use `nl-BE` in `hreflang` and metadata only) |
| `<html>` in English | `lang="en-GB"` |
| Dentist names | `lang="pt" translate="no"` |
| "Global Smile Care" inside Dutch text | `lang="en" translate="no"` |
| Language toggle items | "NL" with `lang="nl"` and accessible name "Nederlands"; "EN" with `lang="en"` and accessible name "English" |

The `lang` attribute on `<html>` must change when the language toggle is used, not only the text. Hyphenation, screen reader pronunciation and quotation marks all depend on it.

### Wrapping and hyphenation by role

| Roles | `text-wrap` | `hyphens` | Other |
|---|---|---|---|
| `display`, `h1`, `h2`, `h3` | `balance` | `manual` | Breaks inside a word happen only at the soft hyphens listed below. |
| `lead`, `body`, `small` in Dutch | `pretty` | `auto` below 768 px, `manual` from 768 px | `hyphenate-limit-chars: 10 4 4`, plus `-webkit-hyphenate-limit-before: 4` and `-webkit-hyphenate-limit-after: 4` for Safari |
| `lead`, `body`, `small` in English | `pretty` | `manual` | |
| `label`, `button`, `numeric`, names, email address, street address | none | `none` | `white-space: nowrap` |

Global safety net on `body`: `overflow-wrap: break-word`. Never `word-break: break-all`, never `overflow-wrap: anywhere`. Every grid and flex child that contains text gets `min-width: 0`, otherwise a long word widens the track instead of wrapping.

Browsers without `text-wrap: balance` or `pretty` fall back to normal wrapping; the non-breaking spaces specified below keep the result acceptable there.

### Long words

Width of each word in pixels at the mobile heading sizes (weight 500, 390 px viewport). Available width: 342 px on the page, 294 px inside a card.

| Word | em | `display` 40 px | `h1` 30 px | `h2` 26 px | `h3` 22 px | Soft hyphen in the content string |
|---|---|---|---|---|---|---|
| woonzorgcentrum | 8.63 | **345, overflows** | 259 | 224 | 190 | `woonzorg&shy;centrum` |
| woonzorgcentrum. (with full stop) | 8.89 | **356, overflows** | 267 | 231 | 196 | as above |
| Tandheelkundige | 8.05 | 322 | 242 | 209 | 177 | `Tandheel&shy;kundige` |
| Tandimplantaten | 7.87 | 315 | 236 | 205 | 173 | `Tand&shy;implantaten` |
| woonzorgcentra | 7.78 | 311 | 233 | 202 | 171 | `woonzorg&shy;centra` |
| verbindingsstuk | 7.48 | 299 | 224 | 195 | 165 | `verbindings&shy;stuk` |
| tandartspraktijk | 7.43 | 297 | 223 | 193 | 163 | `tandarts&shy;praktijk` |
| kunstgebitten | 6.52 | 261 | 196 | 170 | 143 | `kunst&shy;gebitten` |

Rules that follow from the table:

1. **`display` is reserved for the hero headline.** Its longest word is "verdient" (about 150 px). No string containing a word from this table may be set in `display`; "woonzorgcentrum" does not fit at 40 px.
2. **The longest word that appears in a heading must fit at `h1`.** It does: "woonzorgcentrum." is 267 px in 342 px at 390 px wide, and 251 px in 272 px at 320 px wide (where `h1` has shrunk to 28 px). The margin at 320 px is only 21 px, which is why the soft hyphen is still required.
3. **Every word in the table carries its soft hyphen (U+00AD) in the content strings, in both headings and body text**, at the compound boundary shown. This is the only place the word may break. Do not rely on automatic hyphenation for these words: it may choose "woon-zorgcentrum" or "tan-dartspraktijk"-style breaks that are legal but harder to read. Also add `Tandvlees&shy;zorg`.
4. **In cards narrower than 200 px of inner width** (possible in a three-column grid around 768 px), "woonzorgcentra" (187 px at 24 px) will use its soft hyphen. That is acceptable. The Layout Expert should preferably keep treatment cards at two columns until the inner width reaches 300 px.
5. Soft hyphens must be stripped from any string used in `aria-label`, `<title>`, metadata or structured data.

### Orphan control in headings

Bind the last two words of a heading with a non-breaking space (U+00A0) when the bound pair is 14 characters or fewer. Do not bind when the last word is one of the long words above.

| String | Content string | Lines at 390 px |
|---|---|---|
| Een glimlach verdient goede zorg. | `Een glimlach verdient goede[nbsp]zorg.` | 3 at 40 px: "Een glimlach" (236) / "verdient" (150) / "goede zorg." (224) |
| De juiste zorg voor uw gebit. | `… voor uw[nbsp]gebit.` | 2 at 30 px: "De juiste zorg voor" (266) / "uw gebit." (131) without balance; "De juiste zorg" / "voor uw gebit." with balance |
| Tandzorg in het woonzorgcentrum. | no binding; soft hyphen in the last word | 2: "Tandzorg in het" (221) / "woonzorgcentrum." (267) |
| Een vertrouwd gezicht bij elke afspraak. | `… bij elke[nbsp]afspraak.` | 2: "Een vertrouwd gezicht" (320) / "bij elke afspraak." (237) |
| Maak een afspraak of stel uw vraag. | `… stel uw[nbsp]vraag.` | 2: "Maak een afspraak" (267) / "of stel uw vraag." (235) |

"Een vertrouwd gezicht" at 320 px in 342 px is the tightest heading line on the page (22 px spare). This is the reason `h1` is 30 px on mobile and not 32 px: at 32 px that line measures 341 px and would break unpredictably between devices.

On desktop (1440 px, `max-width` as in the scale): the hero headline sets in two lines, "Een glimlach verdient" (804 px) / "goede zorg." If the hero text column is narrower than 804 px it sets in three lines exactly as on mobile. "De juiste zorg voor uw gebit." fits on one line (756 px in 784 px); the other three headings set in two lines.

### Treatment names (`h3`, 22 px, inside a 294 px card)

| String | Width | Result |
|---|---|---|
| Controle en vullingen | 219 | one line |
| Tandvleeszorg | 151 | one line |
| Protheses en kunstgebitten | 286 | one line with 8 px spare, so treat as **at risk**: it will wrap to "Protheses en" / "kunstgebitten" on some devices and at desktop card widths. Both are fine. |
| Tandimplantaten | 173 | one line |
| Tanden bleken | 152 | one line |
| Ambulante tandzorg in woonzorgcentra | 411 | always two lines: "Ambulante tandzorg in" (234) / "woonzorgcentra" (171) |

Because two of the six names take two lines, **every treatment card reserves two lines for its name** (`min-height` of 2 × 1.25 em on the name block) so the one-sentence descriptions start at the same height across the grid.

### Names (`h3`)

| Name | 22 px (mobile) | 28 px (desktop) | Content string |
|---|---|---|---|
| Carla Maria Vilas Boas | 229 | 291 | `Carla[nbsp]Maria Vilas[nbsp]Boas` |
| Tonia Maria Oliveira | 203 | 258 | `Tonia[nbsp]Maria Oliveira` |
| Vasco de Carvalho | 194 | 247 | `Vasco de[nbsp]Carvalho` |

All three fit on one line when the card is at least 300 px wide. If the three-across layout is used on cards narrower than that, all three break between given names and family name ("Carla Maria" / "Vilas Boas"), and the name block reserves two lines on every card so the three people stay visually equal. Names are never hyphenated, never truncated and never abbreviated.

### Buttons

| Label | 17 px, weight 600 | 16 px, weight 600 |
|---|---|---|
| Maak een afspraak | 153 | 144 |
| Book an appointment | 172 | 162 |

Labels never wrap, never truncate and are never shortened per language. Size the button from the English label, which is 19 px wider, so the header does not shift when the language changes: give the Book button `min-width` equal to the English label plus padding.

**At risk: the mobile header.** With 20 px horizontal padding the Book button is 202 px wide at 16 px. Plus a 44 px menu button and two 12 px gaps, that leaves about 72 px of the 342 px for the logo. The wordmark "Global Smile Care" does not fit beside it. On screens narrower than about 560 px the header shows the logo ring without the wordmark. This is for the Layout Expert to confirm; the label must not be shrunk below 16 px to make room.

---

## 4. Numbers

All figures are lining figures (Onest has no old-style set). Proportional by default in running text; **tabular (`font-variant-numeric: tabular-nums`) on the phone number, the opening hours, the "1 / 4" indicator and the address line**, everywhere they appear, so the same number has the same shape in header, hero, contact and footer.

### Phone number

- Displayed as **`+32 3 216 03 08`**, grouped 3 · 1 · 3 · 2 · 2 exactly like that.
- The four gaps are non-breaking spaces (U+00A0) and the element also has `white-space: nowrap`. No hyphens, dots, slashes or brackets.
- Link target: `tel:+3232160308`. Accessible name: "Bel +32 3 216 03 08" / "Call +32 3 216 03 08".
- Do not apply negative letter spacing. Tabular width is 8.38 em: 251 px at the mobile `numeric` size (fits 342 px), 469 px at 56 px, and 142 px at 17 px inside the quiet button in the hero.
- Weight 500 at `numeric` size, 600 inside a button.
- Disable automatic phone number detection styling (`format-detection` meta, `telephone=no`) so iOS does not recolour the number in a colour outside the palette. The explicit `tel:` link remains.

### Opening hours

- Times are 24-hour with a colon and leading zero in both languages: `09:00–18:00`.
- The range mark is an **en dash (U+2013) with no spaces** on either side. Not a hyphen, not an em dash, not the word "tot" inside the table.
- Each time range is wrapped so it cannot break (`white-space: nowrap`), and each time is a `<time>` element with a `datetime` value.
- Apply `font-feature-settings: "case"` together with tabular figures on time ranges: in Onest this raises the colon and the en dash to sit centred on the figures instead of on the lowercase. Check this once in the browser; if the dash looks too high next to the day names, remove the feature rather than nudging it by hand.
- Tabular width of a range is 6.51 em: 117 px at 18 px.
- Day names are written out, lowercase initial in Dutch running text, capitalised as the first word of a table row:

| | Dutch | English |
|---|---|---|
| Row 1 | Maandag–donderdag (180 px at 18 px) · `09:00–18:00` | Monday–Thursday (158 px) · `09:00–18:00` |
| Row 2 | Vrijdag · `09:00–17:00` | Friday · `09:00–17:00` |
| In a sentence | "van 9 tot 18 uur" | "from 9:00 to 18:00" |
| Screen reader text for a range | "9 uur tot 18 uur" | "9 am to 6 pm" |

  The widest row is 180 + 24 gap + 117 = 321 px, which fits 342 px at 390 px wide. Below 360 px the row stacks (day above time). The time column is right-aligned so the tabular figures line up; the day column is left-aligned.
- The day range also uses an en dash without spaces because both sides are single words. Never mix "van … –" or "from … –" with a dash.
- No row for the weekend is shown unless the clinic supplies the wording.
- The row for today is marked by the `mint` dot specified in DESIGN.md and by weight 600 on that row, so the marker is not colour alone.

### Other numerals

- Address: "Tolstraat 40, 2000 Antwerpen". Non-breaking space between "Tolstraat" and "40" and between "2000" and "Antwerpen".
- Progress indicator: "1 / 4" with a normal space each side of the slash, tabular, `label` role.
- No counting or rolling number animation anywhere (already ruled out in DESIGN.md section 6).

---

## 5. Text on dark versus light

Light text on a dark ground looks heavier and tighter than the same text reversed, and thin strokes shimmer for older eyes. The compensation is in tracking and rendering, never in a lighter weight.

| Setting | On light (`enamel`, `porcelain`, `mist`) | On dark (`deep`, `raised`, `abyss`, studio backdrop) |
|---|---|---|
| Font smoothing | browser default | `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` |
| Letter spacing | as in the scale | scale value **plus 0.01em** for `lead`, `body`, `small`, `label`; **plus 0.005em** for `h1`, `h2`, `h3`. `display` is already tuned for dark (it only ever appears there). `button` and `numeric` unchanged. |
| Line height | as in the scale | `body` 1.65 instead of 1.6; others unchanged |
| Headings | 500 | 500 |
| `enamel` text at 18 px and above | n/a | minimum 400 |
| Any text at 16 px or below | 400 (`label` is 500) | **minimum 500** |
| `haze` text below 20 px | n/a | **minimum 500** |
| `haze` text over the backdrop centre (`glow`, 4.90:1) | n/a | **minimum 500 at any size**, and never below 18 px |
| `mint` or `apricot` text (kicker, booking text link) | not permitted (palette rule) | 500, never below 16 px |
| Button labels | 600 | 600 |
| Maximum weight anywhere | 600 | 600 |

Implementation guidance: express the dark compensation as one custom property set on dark sections (for example `--track-comp`) and add it to each role's tracking with `calc()`, so no role has to be defined twice.

Never on any surface: weights below 400, text shadows, glows, outlined or gradient text, opacity below 1 on text to create a "secondary" colour (use `haze` or `slate`, which have audited contrast).

---

## 6. Headline animation

The motion values are fixed in DESIGN.md section 6 and are not restated as options: by line, opacity 0 to 1 and 24 px to 0, 600 ms, `settle`, 80 ms stagger, at most three lines staggered, supporting paragraph 120 ms after the last line with opacity plus 20 px, once only, no mask, no clip, no blur.

### What is in the HTML

Each headline is one heading element containing plain text, server-rendered, with its soft hyphens and non-breaking spaces. No line wrappers, no `<br>`, no per-language manual line breaks. Without JavaScript the page shows every headline, fully visible, wrapped by the browser.

### Text is never invisible

- The hidden starting state exists only inside `@media (prefers-reduced-motion: no-preference)` and only on elements that script has explicitly marked as armed. CSS alone never hides a headline.
- **Below the fold:** script arms a headline (sets its start state) only if it is entirely below the viewport at that moment. A headline that is already on screen when script arrives (deep link, restored scroll position, slow script) is left visible and is not animated.
- **Hero headline:** the one exception, because it is on screen at first paint. A small inline script in the document head adds a class to `<html>` before first paint; under that class the hero headline and its supporting line start hidden. A CSS-only failsafe animation with a 2.5 s delay sets them to fully visible if the main script has not taken over by then. The reveal must be started by font readiness, not by the 3D canvas or the frame sequence finishing; if fonts are not ready within 300 ms of the entrance starting, reveal with the fallback font as a single block rather than wait.
- The Book button and the phone button in the hero are never part of the hidden state (DESIGN.md: no animation may delay access to them).

### Splitting into lines

- Use GSAP SplitText (already a dependency through `gsap`), `type: "lines"`, with `autoSplit` on, the animation created inside its `onSplit` callback, and its `aria` handling left on so assistive technology reads the heading as one sentence. Do not use its `mask` option.
- Split only after `document.fonts.ready` (auto split covers this). Never split with the fallback font and keep those lines.
- Lines are whatever the browser produced, including `text-wrap: balance`. The spec does not prescribe line breaks; the non-breaking spaces in section 3 are the only steering.
- **Stagger cap:** lines 1, 2 and 3 are staggered by 80 ms; any further lines move together with line 3.
- **Hyphenated break:** if a word in the heading has wrapped at a soft hyphen (the word occupies two line boxes), do not split. Animate the whole heading as one block with the same values. This avoids a split that cuts a word's hyphen away from it.
- Only `opacity` and `transform` are animated. Letter spacing, font weight and font size are never animated.

### Surviving reflow

| Event | Behaviour |
|---|---|
| Resize or orientation change before the reveal has triggered | Re-split (auto split does this when the width changes) and keep the hidden start state. |
| Resize during the reveal | Jump the animation to its end state and revert the split. |
| Reveal finished | **Revert the split immediately**, restoring the plain text node. From then on the heading reflows natively and never needs re-splitting. |
| Scroll back up | Nothing. A revealed headline stays revealed (DESIGN.md: does not replay). |

### Surviving the language toggle

- The heading element is keyed by language so it is replaced as a whole when the language changes. React must never be asked to update the text of an element whose children have been split.
- Keep a record, outside the component, of which headings have already been revealed. A heading that was revealed in Dutch appears in English immediately and fully visible, inside the 180 ms language crossfade defined in DESIGN.md. It does not re-run its reveal.
- A heading that had not yet been revealed is armed again in the new language and reveals normally when it reaches 20 percent into the viewport.
- The `lang` attribute on `<html>` changes in the same update, before any re-split, because hyphenation and balance depend on it.

### Reduced motion

With `prefers-reduced-motion: reduce`: no splitting, no armed state, no inline hidden state for the hero, no failsafe needed. All headings and paragraphs are visible at first paint. If the preference changes while the page is open, any active split is reverted and all text is set visible (use `gsap.matchMedia`).

### Scroll story beats

Beat sentences are not split into lines. Each beat fades as one block, tied to scroll, exactly as DESIGN.md section 6 specifies. At 390 px each beat sets in two or three lines of `h2` at weight 400 (widest line 318 px: "verbindingsstuk tussen de"), about 94 px tall, which fits the lower text zone.

---

## 7. Tokens (Tailwind 4)

`--font-onest` is provided by `next/font` on `<html>`. Each `--text-*` token carries its own line height, tracking and weight, so the utility `text-h1` applies the complete role.

```css
@theme inline {
  --font-sans: var(--font-onest), Arial, "Helvetica Neue", Helvetica, sans-serif;
}

@theme {
  /* Weights: the only three in use */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;

  /* Roles */
  --text-display: clamp(2.25rem, 1.5714rem + 3.8095vw, 5rem);
  --text-display--line-height: 1.1;
  --text-display--letter-spacing: -0.015em;
  --text-display--font-weight: 500;

  --text-h1: clamp(1.75rem, 1.2714rem + 2.4762vw, 3.5rem);
  --text-h1--line-height: 1.15;
  --text-h1--letter-spacing: -0.015em;
  --text-h1--font-weight: 500;

  --text-h2: clamp(1.5rem, 1.3rem + 1.3333vw, 2.5rem);
  --text-h2--line-height: 1.2;
  --text-h2--letter-spacing: -0.01em;
  --text-h2--font-weight: 500;

  --text-h3: clamp(1.375rem, 1.2357rem + 0.5714vw, 1.75rem);
  --text-h3--line-height: 1.25;
  --text-h3--letter-spacing: -0.005em;
  --text-h3--font-weight: 500;

  --text-lead: clamp(1.3125rem, 1.1964rem + 0.4762vw, 1.625rem);
  --text-lead--line-height: 1.45;
  --text-lead--letter-spacing: 0em;
  --text-lead--font-weight: 400;

  --text-body: clamp(1.125rem, 1.0786rem + 0.1905vw, 1.25rem);
  --text-body--line-height: 1.6;
  --text-body--letter-spacing: 0em;
  --text-body--font-weight: 400;

  --text-small: 1rem;
  --text-small--line-height: 1.5;
  --text-small--letter-spacing: 0.005em;
  --text-small--font-weight: 400;

  --text-label: 0.9375rem;
  --text-label--line-height: 1.3;
  --text-label--letter-spacing: 0.01em;
  --text-label--font-weight: 500;

  --text-button: 1.0625rem;
  --text-button--line-height: 1;
  --text-button--letter-spacing: 0em;
  --text-button--font-weight: 600;

  --text-button-compact: 1rem; /* Book button in the mobile header only */
  --text-button-compact--line-height: 1;
  --text-button-compact--letter-spacing: 0em;
  --text-button-compact--font-weight: 600;

  --text-numeric: clamp(1.75rem, 1.2714rem + 2.4762vw, 3.5rem);
  --text-numeric--line-height: 1.1;
  --text-numeric--letter-spacing: 0em;
  --text-numeric--font-weight: 500;

  /* Line heights, for the few places a role's default is overridden */
  --leading-display: 1.1;
  --leading-heading: 1.15;
  --leading-subheading: 1.25;
  --leading-lead: 1.45;
  --leading-body: 1.6;
  --leading-body-dark: 1.65;
  --leading-tight: 1;

  /* Tracking */
  --tracking-display: -0.015em;
  --tracking-h1: -0.015em;
  --tracking-h2: -0.01em;
  --tracking-h3: -0.005em;
  --tracking-body: 0em;
  --tracking-small: 0.005em;
  --tracking-label: 0.01em;
  --tracking-comp-dark-text: 0.01em;     /* added to lead, body, small, label on dark */
  --tracking-comp-dark-heading: 0.005em; /* added to h1, h2, h3 on dark */

  /* Measures (maximum line length), in em of the role's own size */
  --measure-display: 11em;
  --measure-h1: 14em;
  --measure-h2: 18em;
  --measure-h3: 15em;
  --measure-lead: 25em;
  --measure-body: 31em;
  --measure-small: 33em;
}
```

Remove the Geist and Geist Mono loaders and the `Arial, Helvetica` body rule from the starter files; there is no monospace role on this site.

---

## 8. Do and do not

1. Do use the named roles only. No size, weight or tracking value outside the tokens.
2. Do set line length in `em`. Never `ch` (it is 40 percent too wide in this font).
3. Do keep every long Dutch compound's soft hyphen in the content string, and strip it from labels and metadata.
4. Do use tabular figures, non-breaking spaces and `nowrap` on every phone number and time range.
5. Do keep `display` for the hero headline alone.
6. Do not use uppercase, italics, underlined headings, weights below 400 or above 600, or the font's stylistic sets.
7. Do not go below 15 px anywhere, or below 18 px for anything a patient has to read as a sentence.
8. Do not hyphenate headings automatically, names, buttons, labels or numbers.
9. Do not hide text in CSS that script has not armed, and do not leave a headline split after its reveal.
10. Do not shorten, truncate or re-word a button label to make it fit; change the layout instead.

---

## Notes for the lead

Points where this specification leans on, or questions, DESIGN.md. None of them is overridden here.

1. **Hero timing (section 6 of DESIGN.md).** "The implant fades over 900 ms; the headline reveal starts 200 ms later" is read here as 200 ms after the fade *starts*. If it means after the fade ends, the headline is invisible for more than a second on every load, which hurts Largest Contentful Paint and the older audience. Please confirm.
2. **Mobile header.** The full Book label, the menu button and the wordmark do not fit together at 390 px at a legible label size. This specification assumes the ring without the wordmark on narrow screens.
3. **Opening hours.** DESIGN.md section 8 abbreviates the days ("ma to do"). This specification writes them out (Maandag–donderdag), which fits at 390 px and is kinder to the audience.
4. **Phone format.** "+32 3 216 03 08" is used as briefed. For local older patients the national form "03 216 03 08" is more familiar; the clinic may prefer it in the Dutch version. It is narrower (6.87 em), so nothing in the layout would need to change.
5. **I and l.** Onest does not distinguish capital I from lowercase l. Accepted for continuity and for its plain zero; revisit only if the site ever has to display codes or reference numbers.
