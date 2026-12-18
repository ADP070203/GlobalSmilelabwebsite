# Global Smile Care: Design Direction

Single source of truth for the look, imagery, 3D render and motion of the site. Every section is reviewed against this document. If something is not covered here, ask the Art Director before inventing it.

---

## 1. Concept

**"Precision you can see, care you can feel."** The site treats one small, well-made object, a dental implant, with the respect a product page gives a watch: one object, one light, a dark teal studio, nothing else in the room. That quiet precision is the argument for the practice. Once the object has made its point, the page opens into warm daylight, because the rest of the visit is about people, reading and choosing, not theatre.

It should feel like a calm, well-lit room: unhurried, exact, legible from across the table. An older patient or a family member of a care-home resident must never feel the site is performing at them.

Three rules follow from the concept and override taste everywhere else:

1. **One object, one light.** Nothing shares the frame with the implant.
2. **The only warm colour on the page is the way to book.** Apricot is reserved for booking actions and appears nowhere else, including in imagery.
3. **Dark is for looking, light is for reading.** Hero and scroll story are dark. Everything a patient has to read and decide on is light. The page closes dark again for contact and booking.

---

## 2. Palette

Built on `#0d3035`. All tokens are flat colours. No gradients except the studio backdrop in section 5.

### Tokens

| Token | Hex | Role |
|---|---|---|
| `abyss` | `#071e22` | Deepest dark. Footer, outer edge of the studio vignette. |
| `deep` | `#0d3035` | **Anchor.** Base dark surface, header bar, primary text on light, dark button fill. |
| `raised` | `#14424a` | Raised dark surface (cards and panels on `deep`). |
| `glow` | `#1a4f57` | Centre of the studio backdrop. Lightest dark that text may ever sit on. |
| `line-dark` | `#2a5c64` | Decorative hairlines on dark (1.89:1 on `deep`, never the only indicator of a control). |
| `control-dark` | `#6f9a9c` | Borders of interactive controls on dark. |
| `enamel` | `#f4f1ea` | Light page surface. Primary text on dark. |
| `porcelain` | `#fbfaf6` | Cards on `enamel`. |
| `mist` | `#e3ebe7` | Cool alternate light surface (mobile care section, placeholder panels). |
| `line-light` | `#d8d5cb` | Decorative hairlines on light (1.30:1, decorative only). |
| `control-light` | `#6b8589` | Borders of interactive controls on light. |
| `haze` | `#a9c3c1` | Secondary text on dark. |
| `slate` | `#47626a` | Secondary text on light. |
| `mint` | `#86c8ae` | Logo colour. Logo, focus rings on dark, slider handle, "today" marker in opening hours. Dark surfaces only. |
| `apricot` | `#eaa46b` | **The single accent. Booking actions only.** Dark surfaces only. |
| `apricot-hover` | `#f2b785` | Book button hover. |
| `apricot-pressed` | `#dc9257` | Book button pressed. |

Not carried over from the old site: navy `#1d3048` and sage `#668f81`. `deep` replaces navy; sage has no job here. Mint and the warm accent are carried over unchanged for continuity.

### Where the page turns light, and why

| Order | Section | Surface |
|---|---|---|
| 1 | Hero | dark (studio backdrop) |
| 2 | Scroll story | dark (studio backdrop) |
| 3 | Treatments | `enamel` |
| 4 | Mobile care | `mist` |
| 5 | Before/after | `enamel` |
| 6 | Dentists | `enamel` |
| 7 | Contact and booking | `deep` |
| 8 | Footer | `abyss` |

The turn happens once, immediately after the implant reassembles. The reason: from that point the visitor is reading and choosing, and dark text on a warm off-white is the most legible setting for older eyes. The page returns to dark only for the closing booking moment, so the end echoes the beginning and the apricot button gets its strongest stage.

The header bar is always `deep`, on every section. This keeps the mint logo and the apricot Book button on a dark ground at all times, where both pass contrast.

### Contrast (WCAG 2.x, computed from sRGB relative luminance)

Permitted text and background pairings. Anything not in this table is not permitted.

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `enamel` | `abyss` | 15.29:1 | Footer text |
| `enamel` | `deep` | 12.48:1 | Body and headlines on dark; text of dark button |
| `enamel` | `raised` | 9.76:1 | Text on raised dark panels |
| `enamel` | `glow` | 8.09:1 | Text over the brightest part of the studio backdrop |
| `haze` | `abyss` | 9.25:1 | Secondary footer text |
| `haze` | `deep` | 7.55:1 | Secondary text on dark |
| `haze` | `raised` | 5.90:1 | Secondary text on raised panels |
| `haze` | `glow` | 4.90:1 | Secondary text over backdrop centre (minimum case, passes) |
| `mint` | `deep` | 7.30:1 | Logo, small kicker text on dark |
| `mint` | `raised` | 5.71:1 | As above on raised panels |
| `mint` | `abyss` | 8.94:1 | Logo in footer |
| `apricot` | `deep` | 6.72:1 | Booking text link on dark |
| `apricot` | `raised` | 5.25:1 | Booking text link on raised panel |
| `apricot` | `abyss` | 8.23:1 | Booking text link in footer |
| `deep` | `apricot` | 6.72:1 | **Book button label** |
| `deep` | `apricot-hover` | 7.97:1 | Book button label, hover |
| `deep` | `apricot-pressed` | 5.56:1 | Book button label, pressed |
| `deep` | `mint` | 7.30:1 | Icon on slider handle |
| `deep` | `porcelain` | 13.48:1 | Body and headlines on cards |
| `deep` | `enamel` | 12.48:1 | Body and headlines on light page |
| `deep` | `mist` | 11.60:1 | Body and headlines on mist |
| `slate` | `porcelain` | 6.24:1 | Secondary text on cards |
| `slate` | `enamel` | 5.78:1 | Secondary text on light page |
| `slate` | `mist` | 5.37:1 | Secondary text and placeholder labels on mist |

Non-text contrast (3:1 required for control boundaries and focus indicators):

| Element | Against | Ratio |
|---|---|---|
| `control-dark` | `deep` | 4.55:1 |
| `control-dark` | `raised` | 3.55:1 |
| `control-light` | `porcelain` | 3.76:1 |
| `control-light` | `enamel` | 3.49:1 |
| `control-light` | `mist` | 3.24:1 |

Forbidden, with the reason so nobody tries it:

| Pairing | Ratio | Rule |
|---|---|---|
| `apricot` on `enamel` | 1.86:1 | Apricot never appears on a light surface, as text or as a fill. |
| `mint` on `enamel` | 1.71:1 | Mint never appears on a light surface. The logo lives only in the header and footer. |
| `mint` or `apricot` on `glow` as small text | 4.73 / 4.36:1 | Too close to the limit or failing. Keep coloured text off the backdrop centre. |
| any text over imagery lighter than `glow` | below 4.5:1 for `haze` | Text over a dark image sits only where the image is no lighter than `#1a4f57`. |

### Buttons

**Book button** (label "Maak een afspraak" / "Book an appointment", always links to the ClickDoc booking URL):

- Fill `apricot`, label `deep` (6.72:1). No border, no shadow, no gradient, no icon animation.
- Hover: fill `apricot-hover` (7.97:1), 180 ms. No scale, no lift.
- Pressed: fill `apricot-pressed` (5.56:1).
- Focus-visible: 2 px solid `enamel` outline, 3 px offset (outline against `deep` is 12.48:1).
- Appears in exactly three places: the header (always), the hero, and the contact section. All three are dark surfaces.
- At most two apricot elements are visible at once: the header button and one in-section booking action.

**Dark button** (every other call to action, used on light surfaces): fill `deep`, label `enamel` (12.48:1). Hover: fill `raised` (9.76:1). Focus-visible: 2 px solid `deep` outline, 3 px offset.

**Quiet button on dark** (for example "Bel ons"): transparent, 1 px `control-dark` border, label `enamel`. Hover: fill `raised`. Focus-visible: 2 px `mint` outline, 3 px offset.

**Focus rings generally:** `mint` on dark surfaces, `deep` on light surfaces, always 2 px with a 3 px offset. Never removed.

---

## 3. Mood and image style

One object in a dark teal studio, photographed like a luxury product, not like a medical diagram.

- **Lighting:** one large softbox as key, upper left, in front of the object. Neutral-warm white. Slow falloff into shadow on the right. The shadow side never goes black: it picks up a dim teal reflection from the room. No rim light, no coloured gels, no warm kicker. Highlights never clip.
- **Camera:** 85 mm, eye level with a slight downward look (about 4 degrees), three-quarter view about 20 degrees to the right of the implant's front face. The implant stands exactly upright, crown at the top, screw pointing down.
- **Depth of field:** the whole object is sharp front to back in the implant stills (about f/8). Only the two macro background images use a visibly shallow focus (about f/2.8).
- **Surface finish:** titanium screw is satin, finely blasted, fully metallic, with crisp thread edges. The abutment is the same metal, more polished. The crown is warm off-white, never pure white, with a soft wet gloss and very slight translucency at the cusps. No scratches, no fingerprints, no dust, no fluids.
- **Background:** seamless deep teal with a soft, wide lighter pool behind the object and darker corners. No floor line, no horizon, no cast shadow, no reflection plane. The object floats. Fine film grain across the whole frame to prevent banding.
- **Never in frame:** gums, bone, jaws, mouths, teeth other than the crown, instruments, drills, blood, gloves, hands, people, text, logos, apricot or orange tones, lens flares, bokeh orbs, particles, glow.

The two light images (bg-02, bg-04) keep the same lighting logic (one soft source from the upper left) on a warm off-white ground.

---

## 4. Style line and image list

### The style line

Paste this verbatim as the first sentence of every image prompt (57 words):

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space.

### Role of the stills

The scroll sequence and hero are rendered from the 3D model. The generated stills are: the look reference the 3D render must match, the static fallbacks for reduced motion and slow devices, the social share image, and supporting visuals in cards. Ten images are specified. Two slots of the twelve are held in reserve for reshoots.

In all implant images the implant is centred, upright, crown up, and the background is plain so the frame can be extended with the CSS backdrop from section 5.

**1. `implant-assembled.png`** · 16:9 · Hero fallback, reduced-motion hero, social share image.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. A single dental implant, fully assembled, standing exactly upright and floating in the centre of the frame, occupying about 60 percent of the frame height: a satin titanium threaded screw at the bottom, a short polished titanium abutment collar above it, and a warm off-white ceramic molar crown on top with a soft gloss. Three-quarter view turned 20 degrees to the right. The whole implant is in sharp focus. Seamless deep teal background, hex 0d3035, with a soft wider pool of slightly lighter teal behind the object and darker corners. No floor, no cast shadow, no reflection. No text, no logos, no people, no hands, no extra parts.

**2. `implant-exploded.png`** · 16:9 · Static fallback for the scroll story; look reference for the exploded 3D frame.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. An exploded view of a single dental implant, three separate parts floating in one exact vertical line in the centre of the frame, together occupying about 78 percent of the frame height: at the top a warm off-white ceramic molar crown with a soft gloss, in the middle a small polished titanium abutment with a tapered cone on top and a short threaded post below, at the bottom a satin titanium threaded screw. Equal air gaps between the parts, each gap about one sixth of the height of the assembled implant. Three-quarter view turned 20 degrees to the right, all three parts in sharp focus. Seamless deep teal background, hex 0d3035, with a soft wider pool of slightly lighter teal behind the parts and darker corners. No floor, no cast shadow, no reflection. Exactly three parts. No text, no logos, no people, no hands, no extra parts.

**3. `implant-screw.png`** · 4:5 · Reduced-motion panel for beat 2.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. A single titanium dental implant screw on its own, standing exactly upright and floating in the centre of the frame, occupying about 65 percent of the frame height: a slightly tapered cylinder with fine, evenly spaced threads, a satin finely blasted surface, fully metallic, with a clean flat top containing a small hexagonal socket. Soft long highlight down the left side, dim teal reflection on the right side. Three-quarter view turned 20 degrees to the right, whole part in sharp focus. Seamless deep teal background, hex 0d3035, slightly lighter behind the object, darker corners. No floor, no cast shadow, no reflection. No text, no logos, no people, no hands, no extra parts.

**4. `implant-abutment.png`** · 4:5 · Reduced-motion panel for beat 3.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. A single titanium dental implant abutment on its own, standing exactly upright and floating in the centre of the frame, occupying about 50 percent of the frame height: a small polished titanium connector with a smooth tapered cone at the top, a narrow rounded collar in the middle and a short threaded post at the bottom, fully metallic with soft studio reflections. Three-quarter view turned 20 degrees to the right, whole part in sharp focus. Seamless deep teal background, hex 0d3035, slightly lighter behind the object, darker corners. No floor, no cast shadow, no reflection. No text, no logos, no people, no hands, no extra parts.

**5. `implant-crown.png`** · 4:5 · Reduced-motion panel for beat 4.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. A single ceramic dental crown in the shape of a molar on its own, upright with the chewing surface at the top, floating in the centre of the frame and occupying about 50 percent of the frame height. Warm off-white ivory colour, not pure white, with a soft wet gloss, gentle natural cusps and very slight translucency at the edges. One broad soft highlight on the upper left, no blown-out whites. Three-quarter view turned 20 degrees to the right, whole crown in sharp focus. Seamless deep teal background, hex 0d3035, slightly lighter behind the object, darker corners. No floor, no cast shadow, no reflection, no gums, no other teeth. No text, no logos, no people, no hands, no extra parts.

**6. `bg-01-studio.png`** · 16:9 · Empty studio backdrop. Poster frame behind the hero and story canvas while frames load.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. An empty seamless photo studio backdrop with no object in it: deep teal, hex 0d3035, with one soft, wide, slightly lighter teal pool of light a little above the centre, fading smoothly to near-black teal in the corners. Perfectly smooth tonal transition with fine film grain, no banding, no horizon line, no floor, no texture, no light rays. No text, no logos, no people, no hands, no extra parts.

**7. `bg-02-enamel.png`** · 16:9 · Light abstract surface. Quiet texture for the before/after placeholder panels and the treatments section header.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. An abstract macro view of a smooth glazed ceramic surface in warm off-white ivory, not pure white: two or three very gentle overlapping curves with a soft gloss, a broad soft highlight on the upper left and a pale grey-green shadow on the lower right. Low contrast, very bright overall, shallow focus with the nearest curve sharp. The surface fills the whole frame; no object is recognisable, no teeth. No text, no logos, no people, no hands, no extra parts.

**8. `bg-03-titanium.png`** · 3:2 · Dark abstract macro. Background of the dental implants card in the treatments grid.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. An abstract extreme macro view of fine satin titanium screw threads running diagonally across the frame from lower left to upper right, fully metallic, with soft long highlights on the thread crests and deep teal reflections in the grooves. Shallow focus: a narrow band of threads sharp in the right third, everything else falling softly out of focus. The left half of the frame is dark deep teal, hex 0d3035, and almost empty. No text, no logos, no people, no hands, no extra parts.

**9. `bg-04-daylight.png`** · 16:9 · Light mood image for the mobile care section.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. A plain warm off-white plaster wall in a quiet room, with soft morning daylight falling across it from a window out of frame on the upper left, making one large gentle window-shaped area of light with soft edges and a pale grey-green shadow. Nothing else in the frame: no furniture, no window, no plants, no objects. Very calm, bright and low in contrast. No text, no logos, no people, no hands, no extra parts.

**10. `bg-05-crown-horizon.png`** · 21:9 · Closing visual for the contact and booking section.

> Photorealistic studio product photograph lit by one large soft key light from the upper left with smooth falloff, shot on an 85mm lens at eye level with gentle depth of field and fine film grain, in a restrained palette of deep teal, warm off-white enamel and satin titanium grey, calm, clinical and uncluttered with generous negative space. An extreme close macro view of the smooth curved upper surface of a warm off-white ceramic dental crown, rising like a low soft horizon along the bottom quarter of the frame only, with a soft wet gloss and one long gentle highlight on the left, falling out of focus toward the right. The upper three quarters of the frame are empty seamless deep teal, hex 0d3035, darkening toward the top corners. No gums, no other teeth. No text, no logos, no people, no hands, no extra parts.

**Acceptance for every generated image:** reject and regenerate if it contains any warm orange tone, pure white pixels on enamel, a visible floor or shadow, more parts than specified, lettering of any kind, or a background hue that differs visibly from `#0d3035` when placed next to the CSS backdrop.

---

## 5. 3D render look

The real-time and pre-rendered frames must be indistinguishable in style from `implant-assembled.png` and `implant-exploded.png`. Units below assume the assembled implant is exactly **H = 2.0 units** tall, centred on the origin, axis on world Y, crown up.

### Proportions (as fractions of H)

| Part | Visible when assembled | Hidden inside neighbours |
|---|---|---|
| Crown | top 0.36 H | none |
| Abutment | collar of 0.08 H between crown and screw | cone of 0.22 H inside the crown, post of 0.12 H inside the screw |
| Screw | bottom 0.56 H | none |

Crown width is about 0.50 H at its widest. Screw diameter is about 0.22 H at the top, tapering to 0.16 H.

### Materials (physically based, `MeshPhysicalMaterial` or equivalent)

| Part | Base colour | Metalness | Roughness | Clearcoat | Clearcoat roughness | Notes |
|---|---|---|---|---|---|---|
| Screw | `#b9bec0` | 1.0 | 0.38 | 0 | n/a | Satin, finely blasted. Fine normal-map grain at very low strength. Thread edges with a small bevel so they catch a highlight. |
| Abutment | `#c9cdce` | 1.0 | 0.20 | 0 | n/a | More polished than the screw. Same metal. |
| Crown | `#efe8d8` | 0.0 | 0.22 | 0.5 | 0.15 | IOR 1.5. Ambient occlusion in the fissures tinted `#e4dac4`. No emissive. No transmission needed. Brightest rendered pixel on the crown must stay below `#fbf8f0`. |

No part is ever pure white or pure black. No wireframes, no glowing edges, no outlines, no x-ray or hologram shading.

### Lighting: one environment plus one soft key

- **Key light:** one rectangular area light, 3 x 3 units, positioned at (-4.0, 4.5, 5.0), aimed at the origin. Colour `#fff4e6`. Set intensity so the crown highlight peaks just under clipping.
- **Environment:** one custom studio environment at `envMapIntensity` 0.7, containing only: a dark teal room (`#0d3035`), one bright soft panel at the key light's position so the metal reflects the same source, and one large dim panel on the right at azimuth +100 degrees in `#1a4f57` at roughly 15 percent of the key's brightness so the shadow side of the titanium reads teal instead of black.
- No other lights. No rim light. No coloured accent light. No apricot anywhere in the scene.
- Tone mapping ACES Filmic, exposure 1.0, sRGB output. No bloom, no chromatic aberration, no vignette pass (the backdrop already darkens at the edges), no depth-of-field blur on the parts.
- No floor, no contact shadow, no reflection plane.

### Backdrop (identical in CSS, in 3D and in the stills)

Radial gradient, ellipse 70 percent wide by 60 percent high, centred at 50 percent horizontal, 44 percent vertical:

| Stop | Colour |
|---|---|
| 0% | `#1a4f57` (`glow`) |
| 30% | `#14424a` (`raised`) |
| 62% | `#0d3035` (`deep`) |
| 100% | `#071e22` (`abyss`) |

Render the 3D frames with a transparent background over this CSS gradient so the two can never drift apart. A monochrome grain overlay at 3 to 4 percent opacity covers the whole dark area to stop banding.

When the implant sits off-centre in a layout, the gradient centre moves with it so the lighter pool stays behind the object.

### Camera

- Perspective, 85 mm full-frame equivalent: vertical field of view **16 degrees**.
- Azimuth 20 degrees to the right of the implant's front face, elevation 4 degrees above horizontal, looking at the centre of the visible stack.
- **Assembled framing:** distance 11.4 units. The implant fills 62 percent of the frame height.
- **Exploded framing:** distance 15.1 units. The exploded stack fills 78 percent of the frame height.
- The move between the two is a straight dolly tied to scroll. No orbit, no roll, no focal-length change.
- The model may turn on its Y axis by a total of at most 25 degrees across the whole scroll story, tied to scroll, in one direction. It never makes a full turn and never turns on its own.

### Exploded distances

The abutment is the anchor and does not move. Movement is on the Y axis only.

| Part | Translation | Resulting visible air gap |
|---|---|---|
| Crown | +0.38 H (0.76 units) up | 0.16 H between top of abutment cone and bottom edge of crown |
| Abutment | 0 | n/a |
| Screw | -0.28 H (0.56 units) down | 0.16 H between tip of abutment post and top of screw |

Total exploded span is 1.66 H (3.32 units). The two visible gaps must be equal. Parts do not rotate relative to each other and do not drift sideways.

### Sequence output (recommendation to engineering)

120 frames across the scroll story, rendered at 1920 x 1080 for landscape and 1080 x 1920 for portrait, transparent background. The hero idle uses a separate short loop described in section 6.

---

## 6. Motion language

Motion is quiet confirmation, never spectacle. If a visitor would describe an effect to someone else, it is too much.

### Easing

| Name | Curve | Use |
|---|---|---|
| `settle` | `cubic-bezier(0.22, 1, 0.36, 1)` | Everything that arrives: text reveals, cards, panels. |
| `glide` | `cubic-bezier(0.65, 0, 0.35, 1)` | Large moves that start and end at rest: language switch crossfade, before/after handle released by keyboard. |
| `leave` | `cubic-bezier(0.4, 0, 1, 1)` | Things that fade out. |
| `touch` | `cubic-bezier(0.2, 0, 0, 1)` | Hover, focus and press feedback. |

Scroll-tied animation is linear against scroll position, with ScrollTrigger scrub smoothing of at most 0.5 s. Lenis smoothing stays light (lerp around 0.1) so the page never feels heavy or delayed.

### Durations

| Size | Duration | Examples |
|---|---|---|
| Small | 180 ms | Hover, focus, button states, language toggle. |
| Medium | 480 ms | A text beat, a card reveal, a placeholder label. |
| Large | 900 ms | Hero entrance, a full headline with three lines. |

Nothing time-based runs longer than 1200 ms except the hero idle loop.

### Headline reveal

- By line, never by letter or word.
- Each line: opacity 0 to 1 and translateY 24 px to 0, 600 ms, `settle`, 80 ms stagger between lines, at most three lines staggered.
- Supporting paragraph follows 120 ms after the last line: opacity only plus 20 px.
- Triggered once when the block is 20 percent into the viewport. It does not replay when scrolling back up.
- No blur, no mask wipe, no scale, no clip-path.

### Scroll story text beats

Each beat fades in over 30 px of upward travel and fades out over 20 px, tied to scroll. Only one beat is visible at a time, with a gap of empty scroll between them so two lines are never legible together.

### Section handovers

- **Dark to light (scroll story to treatments): the one theatrical handover.** When the implant has reassembled, the story stays pinned for a final 100vh while the `enamel` treatments section scrolls up over it at native scroll speed, like a sheet of paper laid over the studio. The top edge of the sheet is straight, with no radius and no shadow. While it rises, the studio behind dims by 15 percent. No colour interpolation is used, so text never sits on an in-between colour.
- **Light to light** (`enamel` to `mist` and back): a plain hard edge. No divider graphics, no waves, no angled cuts.
- **Light to dark (dentists to contact):** a plain hard edge. The effect was spent once and is not repeated.
- The header never changes colour, so no handover logic applies to it. It gains a 1 px `line-dark` bottom hairline once the page has scrolled 80 px.

### Treatment card hover

- The card surface stays `porcelain`. The 1 px `line-light` border becomes `deep` over 180 ms, `touch`.
- The arrow at the bottom right moves 4 px to the right over 180 ms.
- If the card has an image (the implants card), the image scales from 1.00 to 1.03 over 480 ms inside a clipped frame.
- The card does not lift, tilt, glow or cast a larger shadow.
- Focus-visible shows the same state plus the focus ring. On touch devices none of this is needed to understand the card.

### Hero while idle

The implant does not move. The light does: the environment turns plus and minus 4 degrees around the vertical axis on a sine curve with a 16 second period, so the highlight drifts slowly across the titanium and the crown, like a cloud passing a window. It pauses when the tab is hidden or the hero is off screen. No pointer parallax, no tilt on mouse move, no scroll prompt animation beyond a static "scroll" text line.

Hero entrance on load: backdrop is present immediately; the implant fades from 0 to 1 over 900 ms with no movement; the headline reveal starts 200 ms later.

### Reduced motion

With `prefers-reduced-motion: reduce`: Lenis is off, nothing is pinned, nothing is scrubbed, the idle loop is off. The hero shows `implant-assembled.png`. The scroll story becomes four ordinary stacked panels using `implant-assembled.png`, `implant-screw.png`, `implant-abutment.png` and `implant-crown.png`, each beside its line. All content is visible without animation. Hover colour changes remain.

### What never happens

- Nothing spins, bounces, overshoots, wobbles, flies in from off screen or scales up from zero.
- No scroll hijacking, no scroll snapping, no blocked scroll, no forced autoplay sequence the visitor has to wait for.
- No parallax on text. No pointer-follow effects. No custom cursor. No magnetic buttons.
- No letter-by-letter text, no counting numbers, no typewriter, no marquee.
- No particles, glow, bloom, light sweeps across buttons, or pulsing calls to action.
- No sound.
- No animation that delays access to the Book button, phone number or address.

---

## 7. Scroll story beats

Pinned section. Total pin length 320vh on desktop, 280vh on mobile, followed by the 100vh handover. Progress values are fractions of the pin.

Desktop layout: implant at 62 percent of the width, text beats in the left 40 percent, vertically centred. Mobile: implant in the upper 58 percent of the screen, text beat in the lower part on the `deep` zone of the backdrop.

| Beat | Progress | What the visual does | Dutch | English |
|---|---|---|---|---|
| 1. Whole | 0.00 to 0.20 | Implant assembled, exactly as the hero left it. Holds still until 0.12, then the first hint of separation begins. | "Een implantaat bestaat uit drie delen. Samen vervangen ze één tand." | "An implant has three parts. Together they replace one tooth." |
| 2. Screw | 0.20 to 0.45 | Parts separate along the vertical axis, reaching full separation at progress 0.34. Camera dollies back to the exploded framing. Crown and abutment dim to 40 percent; the screw stays at full brightness. | "De schroef: een titanium wortel die in het kaakbot wordt geplaatst." | "The screw: a titanium root placed in the jawbone." |
| 3. Abutment | 0.45 to 0.68 | Stack stays exploded. Emphasis moves to the abutment; screw and crown at 40 percent. | "De opbouw: het verbindingsstuk tussen de schroef en de kroon." | "The abutment: the connector between the screw and the crown." |
| 4. Crown and reassembly | 0.68 to 1.00 | Emphasis moves to the crown until 0.82. From 0.82 to 0.96 all parts return to full brightness and close back together while the camera returns to the assembled framing. Holds assembled to 1.00, then the light sheet rises. | "De kroon: het zichtbare deel van uw nieuwe tand." | "The crown: the visible part of your new tooth." |

Notes:

- Each part gets a small name label (Kroon / Opbouw / Schroef) joined to it by a 1 px `haze` leader line, fading with its beat. Sentence case.
- Emphasis is done by dimming the other two parts, never by glow, outline or colour change on the active part.
- A small "1 / 4" style progress indicator in `haze` is allowed. A "skip" link to the treatments section is required for keyboard users.
- No Book button inside the pinned beats; the header button is enough. The first in-flow call to action after the story is in the treatments section.
- These lines are drafts describing general anatomy of an implant. They make no promise about comfort, duration, lifespan or results, and the final wording needs sign-off from the clinic. Formal "u" throughout in Dutch.

---

## 8. Section-by-section direction

### Header (all sections)
- **Background:** `deep`, solid. No blur, no transparency.
- **Content:** mint logo ring and name at left; section links in `enamel`; "NL / EN" as a plain text toggle; Book button in `apricot` at right. On mobile: logo, Book button, menu.
- **Premium detail:** it never changes. Same height, same colour, same button, from first pixel to last.

### Hero
- **Background:** studio backdrop (section 5).
- **Mood:** a held breath. One object, one light, silence.
- **Key visual:** the assembled implant with the slow idle light drift.
- **Text:** the tagline "Een glimlach verdient goede zorg." as the headline in `enamel`; one supporting line in `haze` naming the practice and Antwerpen-Zuid; Book button in `apricot` and a quiet button with the phone number.
- **Premium detail:** restraint. Nothing in the first screen except the object, one sentence and two actions. No badges, no stats, no trust strip.

### Scroll story
- **Background:** the same studio backdrop, continuous with the hero so the pin begins without any visible seam.
- **Mood:** an unhurried explanation at a workbench.
- **Key visual:** the implant separating into three parts and closing again.
- **Premium detail:** equal gaps and a perfectly straight axis. The exactness of the alignment is the luxury.

### Treatments
- **Background:** `enamel`, cards in `porcelain` with a 1 px `line-light` border.
- **Mood:** daylight after the studio. Clear, orderly, easy to scan.
- **Key visual:** six cards in a 3 x 2 grid (one column on mobile): check-ups and fillings, gum care, dentures and partial dentures, dental implants, teeth whitening, mobile care in care homes. Five are typographic: name, one plain sentence, an arrow. The dental implants card is the single dark card (`deep`, with `bg-03-titanium.png`, text in `enamel` on the dark left half), tying back to the story above. No icon set.
- **Call to action:** one dark button under the grid.
- **Premium detail:** no icons and no illustrations. Six well-set names with room around them read as confidence.

### Mobile care in care homes
- **Background:** `mist`.
- **Mood:** warm, domestic, patient. The emotional centre of the site for families.
- **Key visual:** `bg-04-daylight.png` as a large calm panel beside the text. No people, no equipment.
- **Text:** one large statement sentence, a short paragraph supplied by the clinic, and the phone number as a direct, large, tappable line with a dark button. Do not invent details of how the service works.
- **Premium detail:** the phone number set large as text. For this audience, a visible number is the most reassuring object on the page.

### Before/after
- **Background:** `enamel`.
- **Mood:** honest and matter-of-fact. No transformation drama.
- **Key visual:** one wide slider (3:2) with a vertical handle. Until real photos exist it shows the labelled placeholder from section 9.
- **Slider:** 2 px `enamel` divider line, 44 px round `mint` handle with a `deep` two-arrow glyph, draggable by pointer and touch, operable with arrow keys in 5 percent steps, starts at 50 percent, no auto-play, no demo wiggle on load.
- **Premium detail:** "Voor" and "Na" labels set small and still in the corners, and nothing else on the image.

### Dentists
- **Background:** `enamel`.
- **Mood:** personal and quiet. Three people, named.
- **Key visual:** three equal cards in a row (stacked on mobile), each a 4:5 portrait panel above the name: Carla Maria Vilas Boas, Tonia Maria Oliveira, Vasco de Carvalho. Until real portraits exist, the panels use the placeholder from section 9.
- **Text:** name and "Tandarts" / "Dentist" only. No biographies, specialisms, years of experience, registrations or languages unless the clinic supplies them.
- **Premium detail:** the names set large and given space, each person treated equally.

### Contact and booking
- **Background:** `deep`, with `bg-05-crown-horizon.png` along the bottom edge. Text sits only on the empty teal area.
- **Mood:** the studio again, now as a calm close. One clear next step.
- **Key visual:** the headline, the `apricot` Book button, and the phone number +32 3 216 03 08 as large text.
- **Content:** Tolstraat 40, 2000 Antwerpen (Antwerpen-Zuid); info@globalsmilecare.be; opening hours as a two-column table (ma to do 09:00 to 18:00, vr 09:00 to 17:00) with a small `mint` dot marking today; a link to open the address in a maps app. If a map is shown it is a static, desaturated teal-tinted image link, not an embedded interactive map.
- **Premium detail:** exactly one apricot button in the section, with the phone number as an equal-weight alternative beside it, never competing colours.

### Footer
- **Background:** `abyss`.
- **Mood:** a quiet colophon.
- **Key visual:** the mint logo ring, small. Practice name, address, phone, email, hours, language toggle, legal links in `haze` and `enamel`.
- **Premium detail:** it is short. One row on desktop, no sitemap wall, no social icon cluster unless the clinic supplies accounts.

---

## 9. Placeholders

Principle: a placeholder is an honest, finished-looking reserved space. It must be impossible to mistake for real content and must never look broken, unfinished or like a wireframe. No stock photos, no generated faces, no silhouettes, no avatar icons, no lorem ipsum, no stars, no invented names, quotes, dates or numbers.

Shared look for all placeholders:

- Surface `mist` (on `enamel` sections) or `porcelain` (on the `mist` section), 1 px `line-light` border, same corner radius as real cards.
- No dashed borders, no diagonal hatching, no crossed boxes, no grey "image" icon.
- One label, sentence case, in `slate` (5.37:1 on `mist`, 6.24:1 on `porcelain`), at body size or one step below, never smaller than 14 px.
- The label states what will appear, not that something is missing.
- Each placeholder carries `data-placeholder="true"` so a pre-launch check can list every remaining one.

### Portraits
- 4:5 panel in `mist`.
- The dentist's initials centred, very large, in `deep` at 10 percent opacity (decorative; marked `aria-hidden`). Initials: CV, TO, VC.
- Label at the bottom left inside the panel: "Portret volgt" / "Portrait to follow".
- The real name sits below the panel as normal text. The name is real; only the image is a placeholder.

### Before/after photos
- The slider is fully functional. The left half is a flat `mist` panel and the right half a flat `porcelain` panel, optionally with `bg-02-enamel.png` at 30 percent opacity over both so the divider visibly moves across something.
- "Voor" top left and "Na" top right, in `slate`.
- Centred across the slider, one label: "Voorbeeld. Echte foto's volgen met toestemming van de patiënt." / "Example. Real photos will follow with patient consent."
- No teeth, no mouths, no simulated result, no drawings of teeth.

### Reviews
- One single `porcelain` panel, not a carousel and not a row of three empty cards.
- A short `line-light` rule at the top left, then the label: "Ervaringen van patiënten volgen." / "Patient experiences to follow."
- No quotation marks, no stars, no rating number, no source logos, no attributions.
- Recommended: keep this panel out of the production page entirely until real reviews exist (see open decisions).

### Credentials
Not shown at all until supplied. There is no placeholder for credentials; an empty claim is worse than none.

---

## 10. Review checklist

Judge any screenshot of any section with these. Every answer must be yes.

1. Is every colour on screen one of the tokens in section 2, with no gradient other than the studio backdrop?
2. Does every text and background pairing appear in the permitted contrast table?
3. Is apricot used only for booking actions, only on dark surfaces, and on no more than two elements in view?
4. Is mint used only on dark surfaces (logo, focus ring, slider handle, today marker)?
5. Is the Book button visible in the header, and is its label `deep` on `apricot`?
6. If the implant is shown: is the crown off-white (not pure white), the titanium fully metallic with soft reflections, lit from the upper left, with no floor, shadow or extra light?
7. Is the frame free of gums, mouths, blood, drills, instruments, hands and any generated person?
8. Is there one clear focal point, with at least as much empty space as content around it?
9. Is every piece of body text at a comfortable size for an older reader and never placed over a busy or light part of an image?
10. Are labels in sentence case, with no rows of uppercase tracked text, gradient text, glow, glass panels or decorative blobs?
11. Is every portrait, before/after photo and review either real and supplied by the clinic, or a labelled placeholder exactly as in section 9?
12. Are all facts on screen (names, address, phone, email, hours, treatments, tagline) exactly those in the brief, with nothing invented and no pain-free or guaranteed-result wording?
13. In a motion capture: does text move no more than 40 px, and does nothing spin, bounce, overshoot or fly in?
14. Can the visitor scroll freely at all times, and does the section still read correctly with reduced motion turned on?
15. Would this section still make sense to a visitor whose only goal is to find the phone number or book?

---

## Rulings by the lead

1. **Warm accent stays out of all imagery.** Approved as written. No warm edge light.
2. **Before/after, portraits and reviews are shown as labelled placeholders** in this build, exactly as in section 9, because the client asked for visible placeholders. The reviews panel sits between dentists and contact. Hiding them in production is listed as a launch decision for the clinic.
3. **Beat 4 uses the short wording:** "De kroon: het zichtbare deel van uw nieuwe tand." / "The crown: the visible part of your new tooth." The colour-matching claim is dropped.
4. **"Tandarts" is confirmed.** The clinic's current site labels each of the three "Tandarts · Global Smile Care".
5. **Sequence size.** 96 frames, WebP. Landscape 1600 x 900 for viewports 768 px and wider, portrait 720 x 1280 below that. This replaces the 120-frame, 1920 px recommendation in section 5 to protect mobile performance.
6. **Mobile Book button.** The fixed header with its apricot Book button is the sticky Book button on mobile. It must stay visible at every scroll position, including inside the pinned story.
7. **Image source.** The ChatGPT desktop app cannot be driven from this session (no screen access), so the stills in section 4 are rendered from the same 3D model as the sequence, to the same framing, and saved as WebP in `/public/images`. The prompts stay in section 4 and in `ASSETS.md` so the set can be generated later. `bg-04-daylight` is built in CSS; `bg-02-enamel` is not used.
8. **Treatment cards.** There are no treatment pages yet (no approved copy), so each card links to the booking agenda, except the care-homes card, which goes to the mobile care section.
9. **Languages.** Dutch at `/`, English at `/en`, both statically rendered with `hreflang` alternates; the toggle keeps the scroll position.
10. **Blue colour scheme (owner's decision, 2026-12-18).** This replaces the green and warm palette everywhere above. The accent is the lab's logo blue `#74b6e2` (buttons, with deep navy text). The header and menus are white with dark text. Light surfaces are tints of the logo blue: page `#f4f8fb`, band `#e3f0f9`, cards white, lines `#d3e1ec`. Dark surfaces (home stage, contact band, footer, dark buttons) are deep navy `#102a3b` with `#0a1c28`, `#17384d`, `#1f4a63`. Text is `#102a3b` and `#4a5f6d`. The inner-page hero is a light blue band, not dark. No orange anywhere. Token names in `globals.css` are unchanged (`apricot` now holds the logo blue). The 3D render uses the navy room and fill colours.

---

## Typography

Written by the Typography Expert, merged by the lead. Lead rulings that apply to this part:

- **Hero timing:** the headline reveal starts 200 ms after the implant fade begins, not after it ends.
- **Short viewports:** when the viewport is 700 px tall or less and narrower than 768 px, the `display` role is 32 px so the hero headline sets in two lines ("Een glimlach verdient" / "goede zorg."). This is the `short` step the layout requires.
- **Book label below 360 px:** the visible label shortens to "Afspraak" / "Book" in the header only; the accessible name stays the full label. This is the one exception to "do not shorten a button label".
- **Opening hours:** days are written out (Maandag–donderdag, Vrijdag), which replaces the abbreviated form in section 8.
- **Phone format:** `+32 3 216 03 08` everywhere, as supplied by the client.

Owner: Typography Expert. To be merged into `DESIGN.md` under "Typography". Nothing here overrides the palette, the contrast table or the motion rules; where this document needs something from them it cites them.

**How the widths in this document were obtained.** No browser render was available. Every pixel figure below is the sum of the real glyph advance widths read from the Onest variable font file (`ofl/onest/Onest[wght].ttf` from the Google Fonts repository), instanced at the stated weight, with kerning ignored and with no credit taken for negative letter spacing. Real rendering will therefore be equal or slightly narrower. Average advance per character in running Dutch text: **0.475 em at weight 400, 0.479 em at weight 500**. Dutch compound words run much wider than the average (for example "woonzorgcentrum" is 0.575 em per character), so word widths are always given individually, never derived from the average.

Reference viewport: 390 px wide with 24 px side margins, so **342 px** of content width. Card inner width is assumed to be 294 px (342 minus 24 px padding each side); the Layout Expert may change this and section 3 says what happens if it does.

---

### 1. Font choice

**One family: Onest, variable, weights 400, 500 and 600 in use.** No second family, no display face, no italics.

#### Why Onest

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

#### Loading specification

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

#### Fallback and layout shift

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

### 2. Type scale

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

#### Where each role is used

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

### 3. Dutch handling

#### Language attributes

| Element | Attribute |
|---|---|
| `<html>` in Dutch | `lang="nl"` (plain `nl`, so every browser finds its Dutch hyphenation dictionary; use `nl-BE` in `hreflang` and metadata only) |
| `<html>` in English | `lang="en-GB"` |
| Dentist names | `lang="pt" translate="no"` |
| "Global Smile Care" inside Dutch text | `lang="en" translate="no"` |
| Language toggle items | "NL" with `lang="nl"` and accessible name "Nederlands"; "EN" with `lang="en"` and accessible name "English" |

The `lang` attribute on `<html>` must change when the language toggle is used, not only the text. Hyphenation, screen reader pronunciation and quotation marks all depend on it.

#### Wrapping and hyphenation by role

| Roles | `text-wrap` | `hyphens` | Other |
|---|---|---|---|
| `display`, `h1`, `h2`, `h3` | `balance` | `manual` | Breaks inside a word happen only at the soft hyphens listed below. |
| `lead`, `body`, `small` in Dutch | `pretty` | `auto` below 768 px, `manual` from 768 px | `hyphenate-limit-chars: 10 4 4`, plus `-webkit-hyphenate-limit-before: 4` and `-webkit-hyphenate-limit-after: 4` for Safari |
| `lead`, `body`, `small` in English | `pretty` | `manual` | |
| `label`, `button`, `numeric`, names, email address, street address | none | `none` | `white-space: nowrap` |

Global safety net on `body`: `overflow-wrap: break-word`. Never `word-break: break-all`, never `overflow-wrap: anywhere`. Every grid and flex child that contains text gets `min-width: 0`, otherwise a long word widens the track instead of wrapping.

Browsers without `text-wrap: balance` or `pretty` fall back to normal wrapping; the non-breaking spaces specified below keep the result acceptable there.

#### Long words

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

#### Orphan control in headings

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

#### Treatment names (`h3`, 22 px, inside a 294 px card)

| String | Width | Result |
|---|---|---|
| Controle en vullingen | 219 | one line |
| Tandvleeszorg | 151 | one line |
| Protheses en kunstgebitten | 286 | one line with 8 px spare, so treat as **at risk**: it will wrap to "Protheses en" / "kunstgebitten" on some devices and at desktop card widths. Both are fine. |
| Tandimplantaten | 173 | one line |
| Tanden bleken | 152 | one line |
| Ambulante tandzorg in woonzorgcentra | 411 | always two lines: "Ambulante tandzorg in" (234) / "woonzorgcentra" (171) |

Because two of the six names take two lines, **every treatment card reserves two lines for its name** (`min-height` of 2 × 1.25 em on the name block) so the one-sentence descriptions start at the same height across the grid.

#### Names (`h3`)

| Name | 22 px (mobile) | 28 px (desktop) | Content string |
|---|---|---|---|
| Carla Maria Vilas Boas | 229 | 291 | `Carla[nbsp]Maria Vilas[nbsp]Boas` |
| Tonia Maria Oliveira | 203 | 258 | `Tonia[nbsp]Maria Oliveira` |
| Vasco de Carvalho | 194 | 247 | `Vasco de[nbsp]Carvalho` |

All three fit on one line when the card is at least 300 px wide. If the three-across layout is used on cards narrower than that, all three break between given names and family name ("Carla Maria" / "Vilas Boas"), and the name block reserves two lines on every card so the three people stay visually equal. Names are never hyphenated, never truncated and never abbreviated.

#### Buttons

| Label | 17 px, weight 600 | 16 px, weight 600 |
|---|---|---|
| Maak een afspraak | 153 | 144 |
| Book an appointment | 172 | 162 |

Labels never wrap, never truncate and are never shortened per language. Size the button from the English label, which is 19 px wider, so the header does not shift when the language changes: give the Book button `min-width` equal to the English label plus padding.

**At risk: the mobile header.** With 20 px horizontal padding the Book button is 202 px wide at 16 px. Plus a 44 px menu button and two 12 px gaps, that leaves about 72 px of the 342 px for the logo. The wordmark "Global Smile Care" does not fit beside it. On screens narrower than about 560 px the header shows the logo ring without the wordmark. This is for the Layout Expert to confirm; the label must not be shrunk below 16 px to make room.

---

### 4. Numbers

All figures are lining figures (Onest has no old-style set). Proportional by default in running text; **tabular (`font-variant-numeric: tabular-nums`) on the phone number, the opening hours, the "1 / 4" indicator and the address line**, everywhere they appear, so the same number has the same shape in header, hero, contact and footer.

#### Phone number

- Displayed as **`+32 3 216 03 08`**, grouped 3 · 1 · 3 · 2 · 2 exactly like that.
- The four gaps are non-breaking spaces (U+00A0) and the element also has `white-space: nowrap`. No hyphens, dots, slashes or brackets.
- Link target: `tel:+3232160308`. Accessible name: "Bel +32 3 216 03 08" / "Call +32 3 216 03 08".
- Do not apply negative letter spacing. Tabular width is 8.38 em: 251 px at the mobile `numeric` size (fits 342 px), 469 px at 56 px, and 142 px at 17 px inside the quiet button in the hero.
- Weight 500 at `numeric` size, 600 inside a button.
- Disable automatic phone number detection styling (`format-detection` meta, `telephone=no`) so iOS does not recolour the number in a colour outside the palette. The explicit `tel:` link remains.

#### Opening hours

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

#### Other numerals

- Address: "Tolstraat 40, 2000 Antwerpen". Non-breaking space between "Tolstraat" and "40" and between "2000" and "Antwerpen".
- Progress indicator: "1 / 4" with a normal space each side of the slash, tabular, `label` role.
- No counting or rolling number animation anywhere (already ruled out in DESIGN.md section 6).

---

### 5. Text on dark versus light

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

### 6. Headline animation

The motion values are fixed in DESIGN.md section 6 and are not restated as options: by line, opacity 0 to 1 and 24 px to 0, 600 ms, `settle`, 80 ms stagger, at most three lines staggered, supporting paragraph 120 ms after the last line with opacity plus 20 px, once only, no mask, no clip, no blur.

#### What is in the HTML

Each headline is one heading element containing plain text, server-rendered, with its soft hyphens and non-breaking spaces. No line wrappers, no `<br>`, no per-language manual line breaks. Without JavaScript the page shows every headline, fully visible, wrapped by the browser.

#### Text is never invisible

- The hidden starting state exists only inside `@media (prefers-reduced-motion: no-preference)` and only on elements that script has explicitly marked as armed. CSS alone never hides a headline.
- **Below the fold:** script arms a headline (sets its start state) only if it is entirely below the viewport at that moment. A headline that is already on screen when script arrives (deep link, restored scroll position, slow script) is left visible and is not animated.
- **Hero headline:** the one exception, because it is on screen at first paint. A small inline script in the document head adds a class to `<html>` before first paint; under that class the hero headline and its supporting line start hidden. A CSS-only failsafe animation with a 2.5 s delay sets them to fully visible if the main script has not taken over by then. The reveal must be started by font readiness, not by the 3D canvas or the frame sequence finishing; if fonts are not ready within 300 ms of the entrance starting, reveal with the fallback font as a single block rather than wait.
- The Book button and the phone button in the hero are never part of the hidden state (DESIGN.md: no animation may delay access to them).

#### Splitting into lines

- Use GSAP SplitText (already a dependency through `gsap`), `type: "lines"`, with `autoSplit` on, the animation created inside its `onSplit` callback, and its `aria` handling left on so assistive technology reads the heading as one sentence. Do not use its `mask` option.
- Split only after `document.fonts.ready` (auto split covers this). Never split with the fallback font and keep those lines.
- Lines are whatever the browser produced, including `text-wrap: balance`. The spec does not prescribe line breaks; the non-breaking spaces in section 3 are the only steering.
- **Stagger cap:** lines 1, 2 and 3 are staggered by 80 ms; any further lines move together with line 3.
- **Hyphenated break:** if a word in the heading has wrapped at a soft hyphen (the word occupies two line boxes), do not split. Animate the whole heading as one block with the same values. This avoids a split that cuts a word's hyphen away from it.
- Only `opacity` and `transform` are animated. Letter spacing, font weight and font size are never animated.

#### Surviving reflow

| Event | Behaviour |
|---|---|
| Resize or orientation change before the reveal has triggered | Re-split (auto split does this when the width changes) and keep the hidden start state. |
| Resize during the reveal | Jump the animation to its end state and revert the split. |
| Reveal finished | **Revert the split immediately**, restoring the plain text node. From then on the heading reflows natively and never needs re-splitting. |
| Scroll back up | Nothing. A revealed headline stays revealed (DESIGN.md: does not replay). |

#### Surviving the language toggle

- The heading element is keyed by language so it is replaced as a whole when the language changes. React must never be asked to update the text of an element whose children have been split.
- Keep a record, outside the component, of which headings have already been revealed. A heading that was revealed in Dutch appears in English immediately and fully visible, inside the 180 ms language crossfade defined in DESIGN.md. It does not re-run its reveal.
- A heading that had not yet been revealed is armed again in the new language and reveals normally when it reaches 20 percent into the viewport.
- The `lang` attribute on `<html>` changes in the same update, before any re-split, because hyphenation and balance depend on it.

#### Reduced motion

With `prefers-reduced-motion: reduce`: no splitting, no armed state, no inline hidden state for the hero, no failsafe needed. All headings and paragraphs are visible at first paint. If the preference changes while the page is open, any active split is reverted and all text is set visible (use `gsap.matchMedia`).

#### Scroll story beats

Beat sentences are not split into lines. Each beat fades as one block, tied to scroll, exactly as DESIGN.md section 6 specifies. At 390 px each beat sets in two or three lines of `h2` at weight 400 (widest line 318 px: "verbindingsstuk tussen de"), about 94 px tall, which fits the lower text zone.

---

### 7. Tokens (Tailwind 4)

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

### 8. Do and do not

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

## Layout and spacing

Written by the Space and Layout Expert, merged by the lead. Lead rulings that apply to this part:

- **Dentist portraits on mobile:** while the portraits are placeholders, the mobile panel is capped at 240 x 300, left-aligned, so the section is not 1,650 px of empty panels. Real portraits return to full width.
- **Implants card:** the card image keeps its left 58 percent dark and empty; it is rendered from the 3D model, not generated.
- **Mobile frame size:** the portrait sequence only needs to cover the implant region, so its pixel size is chosen by the 3D Master within a budget of 1.5 MB for the whole mobile sequence and 4 MB for desktop.
- **Pinning:** the stage is pinned with CSS `position: sticky` as specified here; GSAP ScrollTrigger scrubs the timeline against the wrapper and does not pin.

Owner: Space and Layout Expert. To be merged into `DESIGN.md` under "Layout and spacing". Type is referred to by role (display, h2, h3, lead, body, small); sizes belong to the Typography Expert.

Reference viewports used for every number below: **390 x 844** and **390 x 664** (the same phone with browser bars showing), **768 x 1024**, **1440 x 900**. "Mobile" means below 768 px, "tablet" 768 to 1023 px, "desktop" 1024 px and up unless a section says otherwise.

Principles that decide every case not covered here:

1. One idea per section, and at least as much empty space as content.
2. Dark sections are composed around the object. Light sections are left-aligned on the grid.
3. Everything a thumb must hit is at least 48 px tall and never closer than 8 px to another target.
4. Nothing with text in it is ever sized by a viewport unit that changes while scrolling.

---

### 1. Spacing scale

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

### 2. Grid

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

### 3. Breakpoints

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

### 4. Section rhythm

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

#### Viewport units: the rule

| Use | Unit | Why |
|---|---|---|
| Hero minimum height | `100svh` | The small viewport is what is visible with browser bars showing, so both hero buttons are on the first screen. It never changes while scrolling. |
| Sticky stage box (backdrop, canvas) | `100lvh` | The large viewport always covers the screen, so no strip of the next section shows when the address bar collapses. It never changes while scrolling. |
| Positions inside the stage (implant region, text zone, 58 percent line) | `svh`, measured from the top of the stage | Content stays inside the area that is visible with the bars showing. When the bars collapse, only extra empty studio appears at the bottom. |
| Pin length and handover | `lvh` (280 on mobile, 320 on desktop, plus 100 handover) | Static, so scroll distances do not change mid-scroll. |
| Mobile menu panel | `100dvh` minus header | It is not pinned and must fit the visible area exactly. This is the only use of `dvh` on the site. |
| Contact minimum height on desktop | `100svh` | Same value as `vh` on desktop; kept for consistency. |

**`dvh` and plain `vh` are forbidden in the hero and the story.** `dvh` changes when the address bar collapses, which resizes a pinned section and makes it jump. On desktop all three units are equal, so the same CSS serves every width.

#### Stage structure (hero and story share one stage)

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

### 5. Per-section layout

#### 5.1 Header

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

#### 5.2 Hero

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

#### 5.3 Scroll story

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

#### 5.4 Treatments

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

#### 5.5 Mobile care in care homes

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

#### 5.6 Before/after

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

#### 5.7 Dentists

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

#### 5.8 Reviews placeholder panel

`enamel`, no top padding (it follows the dentists by one section-y).

| | 390 | 768 | 1440 |
|---|---|---|---|
| Panel width | 342 | 688 | columns 1 to 8 (792) |
| Panel padding | 24 | 40 | 48 |
| Panel minimum height | 200 | 240 | 280 |

Inside: a 48 px wide, 1 px rule at the top left, 24 px, then the label at lead role. Content is top-left aligned in the panel.

#### 5.9 Contact and booking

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

#### 5.10 Footer

`abyss`. Padding 48 top and bottom, plus `env(safe-area-inset-bottom)` at the bottom.

- **1440:** one row in the container, vertically centred. Left: ring 28 px and practice name. Middle: address, phone, email, hours as one line of small text with 24 px between items. Right: NL / EN toggle and legal links, 24 px apart. Every link has a 48 px tall hit area even though the row is visually compact.
- **768:** two rows, 24 px apart: logo and toggle on the first, details and legal links on the second.
- **390:** one column, left-aligned, 24 px between groups: logo and name; address; phone; email; hours; toggle; legal links. Phone and email rows are 48 px tall.

---

### 6. Tap targets and safe areas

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

### 7. Corner radii, borders and elevation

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

### 8. Ready-to-use tokens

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

### 9. Layout review checks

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
