# Layout and spacing

Owner: Space and Layout Expert. To be merged into `DESIGN.md` under "Layout and spacing". Type is referred to by role (display, h2, h3, lead, body, small); sizes belong to the Typography Expert.

Reference viewports used for every number below: **390 x 844** and **390 x 664** (the same phone with browser bars showing), **768 x 1024**, **1440 x 900**. "Mobile" means below 768 px, "tablet" 768 to 1023 px, "desktop" 1024 px and up unless a section says otherwise.

Principles that decide every case not covered here:

1. One idea per section, and at least as much empty space as content.
2. Dark sections are composed around the object. Light sections are left-aligned on the grid.
3. Everything a thumb must hit is at least 48 px tall and never closer than 8 px to another target.
4. Nothing with text in it is ever sized by a viewport unit that changes while scrolling.

---

## 1. Spacing scale

Base unit 4 px. Tailwind 4's numeric spacing scale (`--spacing: 0.25rem`) is used as is, so the step name is the Tailwind number. Only these eleven steps are allowed for margin, padding and gap.

| Step | px | Used for |
|---|---|---|
| `1` | 4 | Name to role line (dentists). Icon nudge. |
| `2` | 8 | Minimum gap between adjacent tap targets. Icon to label. |
| `3` | 12 | Stacked buttons on mobile. Label to leader line. |
| `4` | 16 | Mobile gutter. Button pair in a row. Headline to supporting line on mobile. |
| `6` | 24 | Desktop gutter. Card padding on mobile. Grid gap between cards. Headline to supporting line on desktop. |
| `8` | 32 | Card padding on desktop. Text to action group on mobile. |
| `12` | 48 | Section heading block to content on mobile. Stacked dentist cards. Footer padding. |
| `16` | 64 | Section heading block to content on tablet. Minimum air between text and the implant on desktop. |
| `20` | 80 | Section padding on mobile. Section heading block to content on desktop. |
| `28` | 112 | Section padding on tablet. |
| `40` | 160 | Section padding on desktop. |

Three tiers, never mixed:

| Tier | Steps | Meaning |
|---|---|---|
| Inside a component | 4, 8, 12, 16, 24, 32 | Padding and gaps within one card, button group, table or text block. |
| Between components | 24, 32, 48, 64, 80 | Grid gaps, heading block to grid, grid to call to action. |
| Between sections | 80, 112, 160 | Top and bottom padding of a section. |

Fixed gaps inside a text block (same at all widths unless stated):

| Pair | Mobile | Tablet | Desktop |
|---|---|---|---|
| h2 to intro paragraph | 16 | 24 | 24 |
| Heading block to content below | 48 | 64 | 80 |
| Paragraph to button or action group | 32 | 32 | 40 |
| Content to the call to action under it | 48 | 48 | 64 |
| Card title to card sentence | 8 | 12 | 12 |

Do not define t-shirt spacing tokens (`--spacing-sm`, `--spacing-lg` and so on) in Tailwind 4: they collide with `max-w-sm`, `w-lg` and other container-size utilities.

---

## 2. Grid

One content container, centred, with full-bleed section backgrounds behind it.

| Width | Columns | Gutter | Outer margin | Content width | One column |
|---|---|---|---|---|---|
| 320 | 4 | 16 | 16 | 288 | 60 |
| 390 | 4 | 16 | 24 | 342 | 73.5 |
| 768 | 8 | 24 | 40 | 688 | 65 |
| 1024 | 12 | 24 | 48 | 928 | 55.3 |
| 1440 | 12 | 24 | 120 (container centred) | 1200 | 78 |
| 1920 | 12 | 24 | 360 (container centred) | 1200 | 78 |

Rules:

- **Maximum content width: 1200 px.** From 1296 px viewport width upward the container stops growing and the margins grow instead.
- Outer margin by breakpoint: 16 px below 360, 24 px from 360, 40 px from 768, 48 px from 1024. Each side is `max(margin, env(safe-area-inset-left/right))`.
- Useful spans at 1440: 4 columns = 384, 5 = 486, 6 = 588, 7 = 690, 8 = 792, 12 = 1200.
- **Maximum text measure: 576 px (36rem)** for body and lead paragraphs, which is about 60 to 68 characters at the assumed body sizes and equals 6 columns at 1440. Headings (h2) may run to 7 columns (690 px). The display headline in the hero is limited by the stage rule in section 5.2, not by this measure.
- **At 320:** everything is a single column of 288 px. Nothing may cause horizontal scrolling; long Dutch compounds in headings need `hyphens: auto` with the correct `lang`. The header shortens its Book label (section 5.1).
- **At 1920 and wider:** the content container stays 1200 px. Section backgrounds, the studio backdrop and the contact image are full-bleed. The dark stage (hero and story) is locked to a 1440 px wide centred box (section 5.2), so the hero composition at 1920 or 2560 is the 1440 composition with more studio on both sides. Section padding does not grow past 160.

---

## 3. Breakpoints

Tailwind 4 defaults, plus one small addition and one removal.

| Name | Min width | rem | Role |
|---|---|---|---|
| (base) | 0 | | 4 columns, 16 px margin. Design must hold from 320. |
| `xs` (added) | 360 | 22.5rem | Margin becomes 24. Header Book label becomes the full label. |
| `sm` | 640 | 40rem | Header shows the wordmark next to the ring. Button pairs sit in a row. |
| `md` | 768 | 48rem | 8 columns, 40 px margin, header 72 px, landscape frame sequence, cards in 2 or 3 columns. |
| `lg` | 1024 | 64rem | 12 columns, 48 px margin, side-by-side hero and story, treatments 3 across. |
| `xl` | 1280 | 80rem | Inline navigation in the header, 160 px section padding. The 1440 design lives here. |
| `2xl` | removed | | Nothing changes above `xl`; remove it so nobody adds a 1536 step. |

Two custom variants that are not width breakpoints:

| Variant | Media query | Role |
|---|---|---|
| `short` | `(max-height: 700px)` | Compact hero spacing on phones with browser bars showing. |
| `landscape-phone` | `(orientation: landscape) and (max-height: 500px)` | Forces the side-by-side hero and story layout on a phone held sideways. |

---

## 4. Section rhythm

Padding is the same top and bottom unless stated. "Section-y" is 80 / 112 / 160 at base / `md` / `xl`.

| Section | Padding 390 (top / bottom) | Padding 768 | Padding 1440 | Minimum height | Unit | Content alignment |
|---|---|---|---|---|---|---|
| Header | 0 (bar 64 tall) | 0 (bar 72) | 0 (bar 72) | fixed height | px | Vertically centred row |
| Hero | 64 header clearance / 32 (20 on `short`) | 72 / 48 | 72 / 0 | `max(100svh, 560px)` | `svh` | Mobile and tablet: text anchored to the bottom, left-aligned. Desktop: text vertically centred in the left column |
| Scroll story (sticky stage) | none; regions in 5.3 | none | none | exactly `100lvh` | `lvh` for the box, `svh` for positions inside it | Object-centred |
| Treatments | 80 / 80 | 112 / 112 | 160 / 160 | none | n/a | Top, left-aligned grid |
| Mobile care | 80 / 80 | 112 / 112 | 160 / 160 | none | n/a | Mobile: top. Desktop: text vertically centred against the image |
| Before/after | 80 / 80 | 112 / 112 | 160 / 160 | none | n/a | Top, left-aligned |
| Dentists | 80 / 80 | 112 / 112 | 160 / 160 | none | n/a | Top, left-aligned grid |
| Reviews panel | 0 / 80 | 0 / 112 | 0 / 160 | none | n/a | Top, left-aligned |
| Contact | 80 / 120 | 112 / 160 | 160 / `calc(10.7vw + 96px)` (250 at 1440) | `100svh` from `lg`, none below | `svh` | Mobile: top. Desktop: vertically centred in the area above the image horizon |
| Footer | 48 / `48 + env(safe-area-inset-bottom)` | 48 / 48 | 48 / 48 | none | n/a | Mobile: stacked. Desktop: one row, centred vertically |

Notes:

- Before/after, dentists and reviews share the `enamel` surface. Before/after and dentists each keep full padding (two ideas, 160 / 224 / 320 px apart). The reviews panel drops its top padding, so it sits one section-y below the dentists.
- No divider graphics between sections; the padding is the divider.
- Every section except the hero and story sets `scroll-margin-top` (section 6).

### Viewport units: the rule

| Use | Unit | Why |
|---|---|---|
| Hero minimum height | `100svh` | The small viewport is what is visible with browser bars showing, so both hero buttons are on the first screen. It never changes while scrolling. |
| Sticky stage box (backdrop, canvas) | `100lvh` | The large viewport always covers the screen, so no strip of the next section shows when the address bar collapses. It never changes while scrolling. |
| Positions inside the stage (implant region, text zone, 58 percent line) | `svh`, measured from the top of the stage | Content stays inside the area that is visible with the bars showing. When the bars collapse, only extra empty studio appears at the bottom. |
| Pin length and handover | `lvh` (280 on mobile, 320 on desktop, plus 100 handover) | Static, so scroll distances do not change mid-scroll. |
| Mobile menu panel | `100dvh` minus header | It is not pinned and must fit the visible area exactly. This is the only use of `dvh` on the site. |
| Contact minimum height on desktop | `100svh` | Same value as `vh` on desktop; kept for consistency. |

**`dvh` and plain `vh` are forbidden in the hero and the story.** `dvh` changes when the address bar collapses, which resizes a pinned section and makes it jump. On desktop all three units are equal, so the same CSS serves every width.

### Stage structure (hero and story share one stage)

To guarantee "exactly as the hero left it" with no seam, the hero and the story share one sticky stage instead of two canvases.

| Element | Size | Behaviour |
|---|---|---|
| Stage wrapper | hero height + spacer | Normal flow. |
| Sticky stage (backdrop, canvas, beat text, labels, progress) | `100lvh`, `position: sticky; top: 0` | First child of the wrapper. Pinning is done by CSS sticky, not by a GSAP pin spacer, so nothing is re-measured when the address bar moves. |
| Hero content block | `min-height: max(100svh, 560px)`, `margin-top: -100lvh` | Scrolls up and away over the stage like any content. The implant does not move. |
| Spacer | pin length + `200lvh`: **480lvh** on mobile, **520lvh** on desktop | Gives hero scroll-out, then the pin (280 / 320), then the 100 handover. |
| Treatments section | `margin-top: -100lvh`, above the stage in stacking order | Rises over the pinned stage during the final 100lvh. Top edge straight, radius 0. |

Story progress 0 is when the hero content has fully scrolled off (scroll position = hero height); progress 1 is one pin length later. ScrollTrigger only scrubs against the wrapper; set `ignoreMobileResize: true`. With reduced motion the stage is not sticky and the spacer is removed (section 5.3).

---

## 5. Per-section layout

### 5.1 Header

Fixed, full width, `deep`, above everything except the skip link. Height never changes on scroll.

| | 320 | 390 | 768 | 1440 |
|---|---|---|---|---|
| Bar height (plus `env(safe-area-inset-top)` as top padding) | 64 | 64 | 72 | 72 |
| Inline padding | 16 | 24 | 40 | container (120) |
| Logo | ring only, 32 px | ring only, 32 px | ring 36 px + wordmark on one line | ring 36 px + wordmark |
| Navigation links | in menu | in menu | in menu | inline, 32 px apart, 48 px tall hit areas |
| NL / EN toggle | in menu | in menu | in menu | inline, each language a 48 x 48 hit area |
| Book button | 48 tall, label "Afspraak" / "Book" | 48 tall, full label | 48 tall, full label | 48 tall, full label |
| Menu button | 48 x 48 | 48 x 48 | 48 x 48 | none |

Order on mobile, left to right: logo, flexible space, Book button, 8 px, menu button. The menu button's icon is 24 px inside a 48 px box; the box overhangs the right margin by 12 px so the icon's edge lines up with the content margin. The ring's 48 px hit area overhangs the left margin by 8 px for the same reason.

How it fits (button label at body size, 20 px inline padding in the button, estimated widths):

| Width | Available | Ring | Min gap | Book button | Gap | Menu (visible part) | Total | Spare |
|---|---|---|---|---|---|---|---|---|
| 390, "Maak een afspraak" | 342 | 32 | 12 | about 180 | 8 | 36 | 268 | 74 |
| 390, "Book an appointment" | 342 | 32 | 12 | about 197 | 8 | 36 | 285 | 57 |
| 320, "Afspraak" | 288 | 32 | 12 | about 109 | 8 | 36 | 197 | 91 |
| 320, full Dutch label (not used) | 288 | 32 | 12 | about 180 | 8 | 36 | 268 | 20 |

Decisions:

- **The Book label is always the full "Maak een afspraak" / "Book an appointment" from 360 px up.** Below 360 px (`xs` not reached) it shortens to **"Afspraak" / "Book"**. The full Dutch label would fit at 320 with 20 px to spare, but the English one would not, and one font-width surprise would break the bar; the short label is the safe choice. The accessible name stays the full label at every width.
- **The wordmark is hidden below 640 px.** Ring plus full booking label plus menu is the mobile header. A two-line wordmark fits at 390 in Dutch with 5 px to spare and fails in English, so it is not used. The practice name is in the hero's supporting line on the first screen.
- The Book label never wraps (`white-space: nowrap`) and the button never shrinks below its content.
- Inline navigation starts at `xl` (1280). Five links plus toggle plus button need about 1040 px, more than the 928 px container at 1024.

**Mobile menu (below 1280):** the menu button toggles a full-screen panel in `deep` that starts directly under the header and is `calc(100dvh - header height)` tall. The header stays in place and visible, with the Book button, and the menu icon becomes a close icon in the same 48 px box. Inside the panel, in the content margins: section links stacked as 64 px tall rows at h3 role, separated by 1 px `line-dark` hairlines; then 32 px; then the NL / EN toggle (two 48 x 48 targets, 8 px apart); pinned to the bottom with `max(24px, env(safe-area-inset-bottom) + 16px)` padding, the quiet phone button, full width, 56 tall. No second Book button in the panel. If the links exceed the height the list scrolls inside the panel. Page scroll is locked and focus is trapped while it is open. At 768 to 1279 the same panel is used, with the links in columns 1 to 8.

### 5.2 Hero

The **object region** R is the box the camera frame is fitted into. The frame is scaled to R's height and centred on R; it may overflow R sideways (it is transparent). The assembled implant fills 62 percent of R's height and is half as wide as it is tall. The backdrop's light pool is centred on the implant horizontally.

| | Mobile (below 768) | Tablet (768 to 1023) | Desktop (1024 and up) |
|---|---|---|---|
| Stage width | viewport | viewport | `min(100vw, 1440px)`, centred |
| R, vertical | header bottom to `58svh` | header bottom to `58svh` | header bottom to stage bottom |
| R centre, horizontal | 50 percent | 50 percent | 62 percent of the stage width |
| Text block, horizontal | margins (4 columns) | centred block, max 560 px, text left-aligned | from the container's left edge to 40 percent of the stage width, capped at 480 px |
| Text block, vertical | anchored to the bottom of the hero | starts at `58svh + 32px` | centred on R's vertical centre |
| Text alignment | left | left | left |
| Buttons | stacked, full width, 56 tall (52 on `short`), 12 apart (8 on `short`) | row, 56 tall, 16 apart | row, 56 tall, 16 apart, may wrap |
| Static "scroll" line | hidden | hidden | container left edge, 40 px from the bottom |

Text block order, top to bottom: headline (display), supporting line (lead, at most 2 lines on mobile), Book button, quiet phone button. Gaps: headline to supporting line 16 (12 on `short`, 24 on desktop); supporting line to buttons 32 (20 on `short`, 40 on desktop).

**390 x 844**

- Header 0 to 64. R is 64 to 490 (426 tall).
- Implant 264 tall x 132 wide, at y 145 to 409 and x 129 to 261. Clear of the header by 81 px, clear of each side margin by 105 px.
- Text block bottom padding 32. With a two-line headline the block is about 304 tall (80 + 16 + 52 + 32 + 56 + 12 + 56) and starts at y 508, which is below the 58 percent line and 99 px under the implant.
- With a three-line headline it is about 344 tall and starts at y 468: it reaches into the empty lower part of R and still clears the implant by 59 px.

**390 x 664 (the `short` variant applies)**

- R is 64 to 385 (321 tall). Implant 199 tall x 100 wide, at y 125 to 324.
- Text block bottom padding 20. With a two-line headline the block is about 276 tall (80 + 12 + 52 + 20 + 52 + 8 + 52) and starts at y 368, 44 px under the implant. Both buttons are fully on the first screen.
- **A three-line headline does not fit here** (it would start 4 px under the implant). Requirement on the Typography Expert: the hero headline sets in at most two lines at a 342 px measure when the viewport is 700 px tall or less, in both languages, by giving the display role a `short` step. Minimum permitted gap between the implant and the text block is 24 px at every size.

**Other cases**

- Viewports shorter than 560 px (old small phones with bars showing): the hero grows to 560 px, the stage stays `100lvh`, and the lower button scrolls into view. Nothing overlaps.
- 320 wide: same rules, margins 16, buttons full width (288).
- 768 x 1024: R is 72 to 594 (522 tall), implant 324 x 162. Text block starts at y 626, centred as a 560 px block.
- 1440 x 900: R is 72 to 900 (828 tall), centred at x 893, y 486. Implant 513 tall x 257 wide, at y 229 to 743 and x 765 to 1021. Text block from x 120 to 576 (456 wide), vertically centred on y 486. Clear gap between text and implant 189 px (minimum allowed 64).
- 1024 x 768: text column 362 px wide (48 to 410), implant centred at x 635.
- 1920 and wider: the stage is the 1440 box centred, so the same numbers apply plus 240 px or more of studio on each side.
- `landscape-phone`: use the desktop arrangement with 24 px margins and one button row.
- Reduced motion: `implant-assembled.png` is fitted to R by the same rule (scaled to R's height, centred on R).

### 5.3 Scroll story

Same stage, same R as the hero, so the implant does not move at the handover from hero to story. In the exploded framing the stack fills 78 percent of R's height; the crown is then about 0.12 x R's height from the axis to its edge.

**Desktop (1024 and up), numbers at 1440 x 900**

| Region | Position | Notes |
|---|---|---|
| Implant | R: y 72 to 900, centred at 62 percent of the stage (x 893) | Exploded stack 646 tall, y 163 to 809: 91 px clear of the header and of the bottom. |
| Text beat | Container left edge to 40 percent of the stage (x 120 to 576), vertically centred on R's centre | Lead role, left-aligned, at most 5 lines. One beat at a time. |
| Part labels | One left-aligned column to the right of the implant, at x = implant centre + 0.12 x R height + 64 px (x 1054) | Each label is vertically centred on its part. The 1 px leader starts 8 px off the part's silhouette and stops 12 px before the label, so leaders to the narrower screw and abutment are longer. Label column has at least 160 px before the container's right edge. |
| Progress indicator "1 / 4" | Container left edge, 40 px from the stage bottom (measured in `svh`) | Small role, `haze`. Static position; only the number changes. |
| Skip link | Container right edge, same baseline as the progress indicator | 48 px tall hit area. Always visible, not only on focus. |

Safe areas on desktop: no text within 32 px of the header's bottom edge or within 40 px of the bottom; no text other than part labels to the right of the 40 percent line; at least 64 px between the text block's right edge and any part of the implant.

**Mobile (below 768), numbers at 390 x 664 and 390 x 844**

| Region | Position | 390 x 664 | 390 x 844 |
|---|---|---|---|
| Implant | R: header bottom to `58svh`, centred horizontally | R 64 to 385. Exploded stack 250 tall, y 99 to 350 | R 64 to 490. Exploded stack 332 tall, y 111 to 443 |
| Part labels | Right of the implant, one column at x = 50 percent + 0.12 x R height + 28 px | x 261, 105 px of room to the margin | x 273, 93 px of room |
| Indicator row | A 48 px tall row starting at `58svh + 8px`: progress indicator at the left margin, skip link at the right margin | y 393 to 441 | y 498 to 546 |
| Text beat | Starts 8 px under the indicator row, margins left and right, left-aligned, lead role, at most 4 lines | from y 449 | from y 554 |
| Bottom safe area | `max(24px, env(safe-area-inset-bottom) + 16px)` above `100svh` | text must end by y 640 | by y 820 |

Everything is positioned from the top of the stage in `svh`, so when the address bar collapses the layout does not move; about 80 to 110 px of extra empty studio appears below the text.

On 320 x 568 the same formulas give R 64 to 329 and labels at x 220 with 84 px of room, enough for "Schroef" at the small role.

**Tablet (768 to 1023):** the mobile arrangement, with the text beat as a centred block of at most 560 px, left-aligned, and the label column at 50 percent + 0.12 x R height + 48 px.

**Stacking inside the stage, back to front:** backdrop, grain, canvas, leader lines and labels, text beat, indicator row. The header is above all of it and is never covered.

**Reduced motion:** four ordinary panels in normal flow on the studio backdrop, each with 80 / 112 / 160 padding. Desktop: text in columns 1 to 5, image in columns 7 to 11 at 4:5 (486 x 608; `implant-assembled.png` is cropped to 4:5 around its centre), text vertically centred on the image. Mobile: image first, 4:5, 240 px wide and centred, then 32 px, then the line.

### 5.4 Treatments

`enamel` sheet. Heading block: h2 in columns 1 to 7, intro paragraph at the text measure, then 48 / 64 / 80 to the grid.

| | 390 | 768 | 1440 |
|---|---|---|---|
| Grid | 1 column | 2 columns x 3 rows | 3 columns x 2 rows (4 columns of the grid each), from `lg` |
| Gap | 16 | 24 | 24 |
| Card width | 342 (288 at 320) | 332 | 384 |
| Card minimum height | 176 | 240 | 300 |
| Dark implants card minimum height | 240 | 240 | 300 |
| Card padding | 24 | 32 | 32 |

- Rows are equal height (`grid-auto-rows: 1fr`), so all six cards in the desktop grid are the same size, including the dark one.
- Card order is the order in DESIGN.md. The dark implants card is fourth: row 2, column 1 on desktop (bottom left, on the same left edge as the heading); row 2, column 2 on tablet; fourth in the stack on mobile. It does not span extra columns; six equal cells keep the grid whole.
- Inside a typographic card: name (h3) at the top left, sentence (body, `slate`) under it, arrow 24 px at the bottom right on the padding line. The sentence keeps at least 24 px clear above the arrow. The whole card is one link and one tap target.
- Inside the dark card: `bg-03-titanium.png` covers the card (`object-fit: cover`, anchored right centre) inside the card's clipped radius. Name, sentence and arrow sit in the **left 58 percent** of the card (text block max width 190 px at 384, 174 px at 342), arrow at the bottom left of the text zone's padding line instead of the bottom right, so nothing sits on the threads.
- Call to action: one dark button 48 / 48 / 64 under the grid, left-aligned on the container edge, 56 tall. Full width on mobile.
- `bg-02-enamel.png` in the heading area is optional. If used: a panel in columns 9 to 12 at 4:3, top-aligned with the h2, from `lg` only. Not shown on tablet or mobile.

### 5.5 Mobile care in care homes

`mist`.

| | 390 | 768 | 1440 |
|---|---|---|---|
| Arrangement | stacked | stacked | two columns |
| Text | 4 columns | columns 1 to 7 | columns 1 to 6 (588), vertically centred on the image |
| Image panel | 342 x 257 (4:3) | 688 x 387 (16:9) | columns 8 to 12, 486 x 608 (4:5) |
| Gap text to image | 48 | 64 | one empty column (126 px) |

- Mobile and tablet order: statement (h2), paragraph, phone number, dark button, then the image. The number comes before the picture.
- Statement to paragraph 24; paragraph to phone number 32; phone number to button 16.
- The phone number is a text link at display or h2 role on one line, in a hit area at least 56 px tall and as wide as the text block. It must not wrap at 288 px; use non-breaking spaces.
- Button: 56 tall, full width on mobile, content width from `sm`.
- The two-column arrangement starts at `lg`.

### 5.6 Before/after

`enamel`. Heading block in columns 1 to 7, then 48 / 64 / 80, then the slider.

| | 390 | 768 | 1440 |
|---|---|---|---|
| Slider width | 342 (288 at 320) | 688 | 1200, see cap |
| Slider height (3:2) | 228 (192 at 320) | 459 | 800 |
| "Voor" / "Na" inset from the top corners | 12 | 16 | 24 |

- Height cap so the whole slider can be on screen under the header: `max-width: calc((100svh - header height - 48px) * 1.5)`. At 1440 x 900 the cap is 1170 px (780 tall); at 1280 x 720 it is 900 px (600 tall). When capped, the slider stays left-aligned on the container edge.
- **Thumb use.** The whole slider surface is the drag area, not only the handle: touching anywhere moves the divider to that point. `touch-action: pan-y` on the slider so a vertical swipe still scrolls the page and a horizontal drag moves the divider.
- Handle: 44 px visible circle, vertically centred, inside a 64 x 64 hit area.
- The divider's travel is limited to 28 px from each edge (8 to 92 percent at 342 px), also for keyboard steps. The handle is therefore always fully inside the image, never clipped, never in the 24 px page margin, and never in the browser's edge-swipe zone.
- The placeholder sentence is centred horizontally, at most 70 percent of the slider's width, and sits in the **bottom third**, 16 px (mobile) or 32 px (desktop) above the bottom edge, so the handle at mid-height never covers it.

### 5.7 Dentists

`enamel`. Heading block in columns 1 to 7, then 48 / 64 / 80.

| | 390 | 768 | 1440 |
|---|---|---|---|
| Arrangement | 1 column, stacked | 3 across | 3 across (4 columns each) |
| Portrait panel (4:5) | 342 x 428 (288 x 360 at 320) | 213 x 267 | 384 x 480 |
| Gap between cards | 48 vertical | 24 | 24 |

- Three across starts at `md` (768). Below that the cards stack in the order of DESIGN.md.
- Each card is a portrait panel, then 20 px, the name (h3), then 4 px, the role line (body, `slate`). No card border or background around the group; only the panel has a surface and radius.
- Names may wrap to two lines; reserve two lines of height at tablet so the three role lines stay on one baseline.
- "Portret volgt" sits 16 px (mobile, tablet) or 24 px (desktop) from the panel's bottom-left corner.
- Note for the lead: stacked placeholder portraits make this section about 1,650 px tall at 390. That follows DESIGN.md ("stacked on mobile"). If it feels empty while the portraits are placeholders, the option is to cap the mobile panel at 240 x 300, left-aligned; not applied here.

### 5.8 Reviews placeholder panel

`enamel`, no top padding (it follows the dentists by one section-y).

| | 390 | 768 | 1440 |
|---|---|---|---|
| Panel width | 342 | 688 | columns 1 to 8 (792) |
| Panel padding | 24 | 40 | 48 |
| Panel minimum height | 200 | 240 | 280 |

Inside: a 48 px wide, 1 px rule at the top left, 24 px, then the label at lead role. Content is top-left aligned in the panel.

### 5.9 Contact and booking

`deep`. `bg-05-crown-horizon.png` is absolutely positioned at the bottom of the section, full-bleed, under the content.

| | 390 | 768 | 1440 |
|---|---|---|---|
| Image box | full width x 240, `object-fit: cover`, anchored bottom centre | full width, 21:9 (329 tall) | full width, 21:9 (617 tall) |
| Visible crown horizon (bottom quarter) | about 60 | about 82 | about 154 |
| Section bottom padding (keeps text off the crown) | 120 | 160 | `calc(10.7vw + 96px)` = 250 |
| Arrangement | 1 column | 1 column, details in two columns | two columns |

**Desktop (from `lg`):**

- Left, columns 1 to 6: h2, 24 px, supporting line, 40 px, the action row.
- Action row: Book button (56 tall), 32 px, the phone number as text at h3 role on the button's centre line, in a 56 px tall hit area. They are one row and read as two equal choices. If they do not fit on one row (1024), the phone number goes under the button with 16 px between.
- Right, columns 8 to 12 (486 px), top-aligned with the h2: address block with the maps link directly under it (16 px), 32 px, email, 40 px, opening hours table.
- The section is at least `100svh` tall and the two columns are vertically centred in the space between the header height and the top of the crown horizon.

**Tablet:** h2, supporting line and action row across columns 1 to 8; 64 px; then address, maps link and email in columns 1 to 4 and the hours table in columns 5 to 8.

**Mobile, top to bottom:** h2; 16; supporting line; 32; Book button, full width, 56 tall; 12; phone number as large text (h3 role), full-width hit area 56 tall, left-aligned; 48; address; 8; maps link (48 tall hit area); 16; email (48 tall hit area); 32; hours table, full width.

**Hours table:** two columns, day at the left, time at the right edge, tabular figures. Rows 44 px tall with a 1 px `line-dark` hairline between rows, none above the first or under the last. A fixed 20 px gutter to the left of the day holds the 8 px `mint` today dot, so rows never shift when the dot moves. Maximum width 400 px on desktop.

**Map:** a text link, not an image, by default. If the static tinted map image is used: 16:9, card radius, under the hours table in the right column on desktop and full width after the hours table on mobile; the whole image is the link.

No text or control may overlap the bottom quarter of the image at any width.

### 5.10 Footer

`abyss`. Padding 48 top and bottom, plus `env(safe-area-inset-bottom)` at the bottom.

- **1440:** one row in the container, vertically centred. Left: ring 28 px and practice name. Middle: address, phone, email, hours as one line of small text with 24 px between items. Right: NL / EN toggle and legal links, 24 px apart. Every link has a 48 px tall hit area even though the row is visually compact.
- **768:** two rows, 24 px apart: logo and toggle on the first, details and legal links on the second.
- **390:** one column, left-aligned, 24 px between groups: logo and name; address; phone; email; hours; toggle; legal links. Phone and email rows are 48 px tall.

---

## 6. Tap targets and safe areas

| Rule | Value |
|---|---|
| Minimum tap target | 48 x 48 px for every link, button and control, on every width |
| Buttons in sections (Book, dark, quiet) | 56 px tall, inline padding 28, minimum width 160 |
| Buttons in the header | 48 px tall, inline padding 20 |
| Hero buttons on `short` | 52 px tall |
| Phone number as text | hit area 56 px tall, at least as wide as its text block |
| Slider handle | 44 px visible, 64 x 64 hit area |
| Minimum gap between adjacent targets | 8 px; 12 px between stacked full-width buttons; 16 px between buttons in a row |
| Links inside running text | exempt from the 48 px rule; never two on adjacent lines |
| Focus ring room | every target keeps 5 px of clear space around it for the 2 px ring at 3 px offset; never clip it with `overflow: hidden` on the parent |

Safe areas (requires `viewport-fit=cover` in the viewport meta):

| Where | Handling |
|---|---|
| Header | `padding-top: env(safe-area-inset-top)`; the bar's 64 / 72 px is in addition |
| Page margins | `max(margin, env(safe-area-inset-left))` and the same on the right, on the container and on the header |
| Hero text block and story text zone | bottom padding `max(stated padding, env(safe-area-inset-bottom) + 16px)` |
| Mobile menu panel | bottom padding `max(24px, env(safe-area-inset-bottom) + 16px)` |
| Footer | `padding-bottom: calc(48px + env(safe-area-inset-bottom))` |

Anchors:

| Target | `scroll-margin-top` |
|---|---|
| Every section that begins with its own top padding (treatments, mobile care, before/after, dentists, contact) | header height + `env(safe-area-inset-top)`: 64 on mobile, 72 from `md`. The section's own padding provides the air. |
| Reviews panel and any in-section target (a heading, a card) | header height + 24 |
| Hero (`#top`) | 0 |
| Treatments, reached from the story's skip link | same 64 / 72; because of its `-100lvh` margin this lands exactly at the end of the handover |

Also set `scroll-padding-top` on the root to the header height as a fallback, and give Lenis the same value as a negative offset for anchor scrolling, so the two never disagree.

---

## 7. Corner radii, borders and elevation

| Token | Value | Used for |
|---|---|---|
| `radius-card` | 20 px | Cards, placeholder panels, image panels, the slider, the optional map image |
| `radius-control` | 12 px | Small surfaces: the focus outline of text links, small inline panels |
| `radius-pill` | 9999 px | All buttons, the slider handle, the menu button's focus shape |
| none | 0 | Section edges, the header, the rising treatments sheet, the mobile menu panel, the contact image |

Borders:

| Use | Value |
|---|---|
| Card and placeholder border | 1 px `line-light` |
| Hairlines on dark (header after 80 px of scroll, menu rows, hours rows) | 1 px `line-dark` |
| Interactive control boundary | 1 px `control-dark` or `control-light` |
| Leader lines in the story | 1 px `haze` |
| Slider divider | 2 px `enamel` |
| Focus ring | 2 px, 3 px offset (colours per DESIGN.md) |

Elevation: none. No `box-shadow` or `drop-shadow` anywhere, no lift on hover. Depth comes from surface colour only. Stacking order is fixed:

| Layer | z-index |
|---|---|
| Stage (backdrop, canvas, story text) | 0 |
| Hero content, normal sections | 10 |
| Treatments sheet during the handover | 20 |
| Mobile menu panel | 40 |
| Header | 50 |
| Skip link when focused | 60 |

---

## 8. Ready-to-use tokens

Tailwind 4. Static tokens go in `@theme`; values that change per breakpoint live on `:root` and are exposed through `@theme inline`.

```css
@theme {
  /* Spacing: Tailwind's numeric scale, 1 unit = 4px.
     Allowed steps: 1 2 3 4 6 8 12 16 20 28 40 */
  --spacing: 0.25rem;

  /* Breakpoints */
  --breakpoint-xs: 22.5rem;  /* 360 */
  --breakpoint-sm: 40rem;    /* 640 */
  --breakpoint-md: 48rem;    /* 768 */
  --breakpoint-lg: 64rem;    /* 1024 */
  --breakpoint-xl: 80rem;    /* 1280 */
  --breakpoint-2xl: initial; /* removed */

  /* Container widths (max-w-content, max-w-measure, ...) */
  --container-content: 75rem;   /* 1200 */
  --container-stage: 90rem;     /* 1440, hero and story stage */
  --container-heading: 43.125rem; /* 690, 7 columns */
  --container-measure: 36rem;   /* 576, body text */
  --container-beat: 30rem;      /* 480, hero and story text on desktop */
  --container-tablet-text: 35rem; /* 560, centred text block on tablet */

  /* Radii */
  --radius-card: 1.25rem;    /* 20 */
  --radius-control: 0.75rem; /* 12 */
  --radius-pill: 9999px;

  /* Borders */
  --border-width-hairline: 1px;
  --border-width-divider: 2px;

  /* Tap targets */
  --size-tap: 3rem;          /* 48 */
  --size-button: 3.5rem;     /* 56 */
  --size-button-short: 3.25rem; /* 52 */
  --size-handle: 2.75rem;    /* 44 visible */
  --size-handle-hit: 4rem;   /* 64 */

  /* Stacking */
  --z-stage: 0;
  --z-content: 10;
  --z-sheet: 20;
  --z-menu: 40;
  --z-header: 50;
  --z-skip: 60;
}

:root {
  --header-h: 4rem;       /* 64 */
  --page-margin: 1rem;    /* 16 */
  --grid-gutter: 1rem;    /* 16 */
  --grid-columns: 4;
  --section-y: 5rem;      /* 80 */
  --block-gap: 3rem;      /* 48, heading block to content */

  --header-total: calc(var(--header-h) + env(safe-area-inset-top, 0px));
  --margin-left: max(var(--page-margin), env(safe-area-inset-left, 0px));
  --margin-right: max(var(--page-margin), env(safe-area-inset-right, 0px));

  /* Stage */
  --stage-h: 100lvh;
  --hero-min-h: max(100svh, 35rem);
  --object-line: 58svh;        /* bottom of the implant region on mobile and tablet */
  --object-x: 50%;             /* implant centre */
  --story-pin: 280lvh;
  --story-spacer: 480lvh;      /* pin + 200lvh */
}

@media (min-width: 22.5rem) {
  :root { --page-margin: 1.5rem; }                 /* 24 */
}
@media (min-width: 48rem) {
  :root {
    --header-h: 4.5rem;                            /* 72 */
    --page-margin: 2.5rem;                         /* 40 */
    --grid-gutter: 1.5rem;                         /* 24 */
    --grid-columns: 8;
    --section-y: 7rem;                             /* 112 */
    --block-gap: 4rem;                             /* 64 */
  }
}
@media (min-width: 64rem) {
  :root {
    --page-margin: 3rem;                           /* 48 */
    --grid-columns: 12;
    --object-line: 100%;
    --object-x: 62%;
    --story-pin: 320lvh;
    --story-spacer: 520lvh;
  }
}
@media (min-width: 80rem) {
  :root {
    --section-y: 10rem;                            /* 160 */
    --block-gap: 5rem;                             /* 80 */
  }
}

@theme inline {
  --spacing-header: var(--header-total);   /* h-header, top-header, scroll-mt-header */
  --spacing-margin: var(--page-margin);    /* px-margin */
  --spacing-gutter: var(--grid-gutter);    /* gap-gutter */
  --spacing-section: var(--section-y);     /* py-section */
  --spacing-block: var(--block-gap);       /* mt-block */
}

@custom-variant short (@media (max-height: 700px));
@custom-variant landscape-phone (@media (orientation: landscape) and (max-height: 500px));
```

The container is: `width: 100%; max-width: calc(var(--container-content) + 2 * var(--page-margin)); margin-inline: auto; padding-left: var(--margin-left); padding-right: var(--margin-right);`. At 1440 this gives a 1200 px content box with 120 px either side.

---

## 9. Layout review checks

Judge a screenshot at 390 and at 1440. Every answer must be yes.

1. Does every text block, card and image start on the content margin (24 px at 390, 120 px at 1440) or on a column edge, with nothing closer to the screen edge than the margin except full-bleed backgrounds?
2. At 390, does the header show the ring, the full "Maak een afspraak" button and the menu button on one line, each at least 48 px tall, with at least 8 px between the two buttons and nothing clipped or wrapped?
3. Is the top of every section's first heading clear of the fixed header after jumping to it from a navigation link?
4. In the hero, are the implant, the headline, the supporting line and both buttons all fully visible on the first screen (at 390 x 664 as well as 390 x 844), with at least 24 px between the implant and the text and no text over the implant?
5. At 1440, is the implant centred at about 62 percent of the width, with all hero or story text ending before 40 percent of the width and at least 64 px of empty studio between them?
6. At 390 in the story, is the implant entirely between the header and the 58 percent line, and the beat text, progress indicator and skip link entirely below that line and above the bottom safe area?
7. Is the vertical padding above and below the section's content equal and equal to the section value (80 px at 390, 160 px at 1440), with no section visibly tighter than its neighbours?
8. Are the six treatment cards the same width, in equal-height rows (3 x 2 at 1440, one column at 390), with the single dark card fourth and its text only on the dark left part?
9. Is no paragraph wider than 576 px, and no line of body text longer than about 70 characters?
10. Is every tappable thing at least 48 px tall, with at least 8 px between neighbours, and is the before/after handle fully inside the image and not at the screen edge?
11. In the contact section, are the Book button and the phone number next to each other (1440) or directly under one another (390) with nothing between them, and is all text clear of the crown along the bottom?
12. Is the page free of horizontal scrolling, shadows, and any corner radius other than 20 px on cards and panels and full pills on buttons?
