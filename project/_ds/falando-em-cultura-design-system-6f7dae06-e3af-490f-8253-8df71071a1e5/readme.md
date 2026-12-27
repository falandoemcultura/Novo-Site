# Falando em Cultura — Design System

**Falando em Cultura** ("Talking about Culture") is a Brazilian, Portuguese-language Instagram channel about culture — music, cinema, books, visual arts, theatre — presented with a playful pop-art attitude. The mark says it all: a classical marble bust (Michelangelo's David) painted hot magenta, wearing yellow shades, grinning, and *talking* through a yellow comic speech balloon with halftone dots behind it. High culture × pop culture, approachable and fun.

## Sources
- `uploads/WhatsApp Image 2026-10-07 at 17.03.14.jpeg` → copied to `assets/logo-falando-em-cultura.jpg` (1600×1600 JPG, white field). **The only visual source provided.**
- Instagram: https://www.instagram.com/falandoemcultura/ — *could not be fetched* (login wall). No real posts, captions or highlights were reviewed; copy and post layouts here are derived from the logo and should be validated against the feed.

## Products / surfaces
- **Instagram feed** (posts, carousels) — the primary surface. UI kit: `ui_kits/instagram/`.
- **Website** (theatre reviews, agenda, sponsorship, supporters, contact, admin editor) — original proposal. UI kit: `ui_kits/website/`.

---

## CONTENT FUNDAMENTALS
- **Language:** Brazilian Portuguese. Keep accents (ê, ã, ç) — fonts were chosen to support them.
- **Voice:** a well-read friend at the bar. Curious, informal, a bit cheeky; never academic or snobby. The bust *talks* — copy is spoken, not written.
- **Person:** talk to *você*, speak as *a gente* (we) — e.g. "A gente separou 5 clássicos pra você começar."
- **Register:** colloquial contractions are welcome: *pra*, *tá*, *bora*. Questions and hooks open posts: "Você sabia?", "Bora falar de…?", "E tem mais:".
- **Casing:** Headlines in sentence case in brush type ("Agenda da semana"); comic labels/buttons in Bangers, which reads as caps ("ARRASTA →", "OUÇA AGORA"). Tags are uppercase.
- **Length:** one idea per slide. Cover = 3–6 words. Fact slide = ≤ 35 words. Bold the proper noun / key fact.
- **Emoji:** none in designed artwork (the brand's expressiveness comes from type and bubbles). Captions may use them sparingly — unverified.
- **Examples:** "Tropicália: a revolução colorida" · "Você sabia?" · "Cultura é pra todo mundo." · "Ops, isso não é um nome." (error) · "Uma news por semana. Sem spam."

## VISUAL FOUNDATIONS
- **Colours:** four flat inks lifted from the logo — Magenta `#EE1EE4`, Yellow `#F7EC1B`, Red `#E5180F` (accent only, like the lip), Ink `#0E0E0E` — on white paper. No gradients. Ink text on magenta/yellow; white text only on ink/red. Tints (`--fc-*-tint`) for quiet surfaces.
- **Type:** brush script for display (logo lettering — substituted with *Permanent Marker*), comic lettering for headlines/labels (*Bangers*), grotesk body (*Archivo*). Brush display is tilted −2° to −4°, one phrase per composition.
- **Line:** everything is outlined in ink like a comic: 2px (tags), 3px (UI), 5px (bubbles / 1080 posts).
- **Shadows:** hard, zero-blur offset shadows to bottom-right in ink (`--shadow-pop*`), echoing the bubble's drop shadow in the logo. Occasionally magenta (`--shadow-pop-hot`). Never soft/blurred shadows.
- **Texture/background:** Ben-Day halftone dots (`--halftone`, `Halftone` component), usually faded with a mask toward one side or radially. Backgrounds are flat brand fields (magenta, yellow, ink) or white. No photos were provided; if used, treat as high-contrast, cut-out, possibly duotone magenta/ink.
- **Shapes:** oval speech balloons with tail; pills for buttons/tabs; 12px panels for cards ("comic panels"); circles for icon buttons.
- **Cards:** flat fill + 3px ink border + 12px radius + 6px hard ink shadow. Interactive cards lift (−2px, shadow → 10px).
- **Hover:** shadow grows (6→8px) and element shifts up-left — "pops off the page". Ghost buttons underline.
- **Press:** shadow collapses to 0 and element translates into its shadow ("sinks"). No colour change needed.
- **Focus:** 4px magenta hard shadow on inputs.
- **Animation:** quick and springy — `--ease-pop` (overshoot) for toggles/entrances, `--ease-out` for hovers, 120–360ms. Wobble/tilt is fine; no long fades.
- **Transparency & blur:** essentially none. Only exception: modal scrim `rgba(14,14,14,.82)`. No glassmorphism.
- **Layout:** generous 64px margins on 1080 posts; elements may overlap and tilt for collage energy; handle `@falandoemcultura` bottom-left on every post.
- **Imagery vibe:** saturated, warm-hot, high-contrast, pop-art / Lichtenstein / Warhol. Classical artworks re-coloured.

## ICONOGRAPHY
- No icon set was provided. **Substitution:** [Lucide](https://lucide.dev) via CDN (`https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`) at **stroke-width 2.5**, in ink, usually inside a round outlined `IconButton` — chunky strokes match the comic line.
- Common glyphs: play, pause, headphones, mic, music, film, book-open, palette, theater, share-2, heart, arrow-left/right, x.
- Unicode arrows (→) are used inline in comic labels ("ARRASTA →"). No emoji in artwork. No icon font.
- The logo is a raster JPG; no SVG mark exists. Do not redraw it.

## Fonts — ⚠ substitutions
All loaded from Google Fonts (`tokens/fonts.css`). Originals unknown:
- Logo brush lettering → **Permanent Marker**
- Comic headline → **Bangers**
- Body → **Archivo**

## Index
- `styles.css` — entry; imports `tokens/{fonts,colors,typography,spacing,effects}.css`
- `assets/logo-falando-em-cultura.jpg` — logo
- `guidelines/` — specimen cards (colours, type, spacing, radii, shadows, halftone, logo, motifs, icons)
- `components/` — React primitives
- `ui_kits/instagram/` — profile/feed mock + post templates
- `ui_kits/website/` — site (Home, Reviews, Review, Agenda, Patrocínio, Apoiadores, Contato, Admin)
- `thumbnail.html`, `SKILL.md`

## Components
- **core/**: Button, IconButton, Tag, Card
- **brand/**: SpeechBubble, Halftone, Logo
- **forms/**: Input, Switch
- **navigation/**: Tabs

No source defined a component inventory, so this is a standard set sized to an Instagram/culture brand. **Intentional additions:** SpeechBubble, Halftone, Logo — the brand's signature motifs as reusable pieces.
