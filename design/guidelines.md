# Drone Home Media — Brand, Design & Coding Guidelines
**Version 1.38 (draft for approval)** | Strict rules for AI-assisted design and development
Use this document in every prompt. No interpretation allowed outside these rules.

Items marked **[CONFIRM]** are waiting on an answer from the owner. Do not ship them as written.

---

## How to Use This Document
Attach or paste this file (or the Quick AI Prompt in section 15) at the start of every AI session that designs or codes the Drone Home Media site.
Follow every rule exactly. Do not invent, approximate, or "improve" on the values below.

---

## 1. Brand Overview

**Business name**: Drone Home Media (short form "DHM" only after the full name has appeared on the page)
**Positioning**: New England's luxury real estate media team. Photography, cinematic video, drone, twilight, floor plans, Matterport and virtual staging, delivered next business day by a full-time, fully trained team.
**Audience**: Listing agents and teams in Massachusetts, Rhode Island, Connecticut, southern New Hampshire and Vermont, with a focus on high-end and luxury listings. Secondary: brokerages and brand-marketing clients.
**Tagline (proposed)**: "Listings, elevated." **[CONFIRM]**
**Voice**:
- Confident and quiet. Let the work and the numbers speak. No hype words ("like never before", "stunning", "jaw-dropping").
- Short sentences. Agent-to-agent language: listing, showing, MLS, days on market.
- Specific over vague: "Photos delivered next business day", not "fast turnaround".
- Never use ALL CAPS for headings or buttons. Eyebrow labels (section 4) are the only uppercase text.

**Proof points (use exactly)**:
- 20,000+ homes photographed
- 2,000+ agents served
- Since 2015
- 30+ team members (confirmed by the owner, 2026-12-23; use this number site-wide)
- 5.0★ on Google (30 reviews, December 2026). Pull the live count at build time; never hard-code a number higher than Google shows.
- Photos, floor plans and property website next business day; reels 2–3 business days; other video 3–5 business days
- As featured in: NBC Boston, CBS News Boston, The Boston Globe, Boston Herald, Mansion Global, Boston Magazine, Boston.com, New York Post

---

## 2. Logo

- Official marks: the "DHM" outlined monogram in a square frame, paired with the "DRONE HOME MEDIA" wordmark.
- Source files: the owner's Illustrator files (single-color vector). Web exports live in `/assets/logo/`, each in an **Ink** (`#151411`) version for light backgrounds and a **White** (`#FFFFFF`) version for dark backgrounds and over photography:

| File | Use |
|------|-----|
| `dhm-logo-horizontal-{ink,white}.svg` | Monogram left, wordmark right. Site footer, email signatures, any space under 32px tall |
| `dhm-logo-wordmark-{ink,white}.svg` | **Stacked. Site header (v1.9).** "DRONE HOME" with "MEDIA" beneath and the monogram right. Never below 32px tall, so "MEDIA" stays legible |
| `dhm-monogram-{ink,white}.svg` | Monogram alone. Social avatars, watermarks, loading states |
| `dhm-monogram-vertical-large-{ink,white}.svg` / `-small-` | Monogram with vertical wordmark. Print, video end cards. Not for the website header |
| `favicon.svg`, `favicon-32.png`, `favicon-180.png` (Apple touch), `favicon-512.png` | White monogram on an Ink tile, so the thin outlines stay legible at small sizes |

- Header logo (v1.9): the stacked `dhm-logo-wordmark`, 32px tall at every width (210px wide), token `--header-logo-h`. It does not grow on desktop because at 1024px the header has no room left. The desktop nav links share the free width (`justify-content: space-evenly`, 8px minimum gap).
- The logo is never gold. Gold is reserved for the single primary action (section 3).
- Minimum height: 32px for the stacked wordmark; 28px mobile and 32px desktop for the horizontal logo. Minimum clear space: the height of the "DH" monogram on all sides.
- Alt text: "Drone Home Media" (never empty).
- Do not stretch, recolor outside the two versions, rotate, add shadows or glows, or place on busy areas of a photo without the overlay from section 8.

---

## 3. Color Palette (Exact Values Only)

| Role | Hex | Allowed Use |
|------|-----|-------------|
| Ink | `#151411` | Accent: headings, body-text emphasis, outline buttons, thin rules, the selected toggle option, logo (light version). Never a section or card background |
| Charcoal | `#23211C` | Reserved. Not used for backgrounds since v1.7 |
| Graphite | `#312F2A` | Hover state for Ink buttons only; dividers on dark sections |
| Body Text | `#42403A` | All body copy on light backgrounds |
| Muted Text | `#6B6860` | Captions, meta, secondary labels on light backgrounds (never body paragraphs) |
| Stone | `#F7F5F0` | **Secondary surface (off-white).** Alternating sections, proof strip, footer |
| Mist | `#EEEAE2` | Table header rows, image placeholders, hover fills. Not a section background |
| White | `#FFFFFF` | **Primary surface.** Page background, header, hero, cards, mobile booking bar |
| Silver | `#C9C6BF` | Body text on Ink/Charcoal; borders on light backgrounds |
| DHM Gold | `#BF9B30` | ONE primary CTA per screen, plus the supporting accents listed in the gold rule |
| Deep Gold | `#8A6A1F` | Gold text/icons on White or Stone only (eyebrows, the recommended-package label). Never on Mist |
| Error | `#B3261E` | Form error text and borders only |
| Success | `#2E6B4F` | Success messages and checkmarks only |

**One hue for every neutral (v1.9, craft rule 4)**: every neutral is a tint or shade of the brand's warm hue (about 43°, the hue of Gold, Stone, Mist, Silver and Muted). Until v1.8, Ink, Charcoal, Graphite and Body Text were cool blue-greys (210–218°). They were re-hued at the same lightness. Cool greys mixed into warm pages make a design look generic and AI-made. The logo SVGs and `favicon.svg` use the new Ink; the PNG exports keep `#111315` until they are next exported.

**Where these came from (Wix theme → new palette)**:

| Wix theme color | Decision |
|-----------------|----------|
| `#BF9B30` gold | **Kept exactly** as DHM Gold; its use is restricted (gold rule below) |
| `#000000` black | Softened to Ink `#151411` (warm-shifted from `#111315` in v1.9) |
| `#FFFFFF` white | Kept |
| `#E8E8E8` light gray | Replaced by warm Mist `#EEEAE2` / Stone `#F7F5F0` |
| `#C2C1C1` mid gray | Replaced by warm Silver `#C9C6BF` |
| `#767474` dark gray | Replaced by Muted Text `#6B6860` (`#767474` fails 4.5:1 on Stone) |
| `#EEF2C1` pale yellow | Retired |
| `#3E81F6` blue | Retired (also retire the stray `#116DFF` and orange `#FA854F` found on the live site) |

**The gold rule (most important rule in this document)**:
- Exactly **one** gold-filled button visible per screen (viewport). It is always the primary booking action.
- Gold buttons use **Ink text** (`#151411` on `#BF9B30` = 6.97:1). White text on gold is forbidden (2.64:1, fails WCAG).
- **Supporting gold accents** (allowed in addition to the one gold button):
  - Eyebrow labels above headings (Deep Gold on White/Stone; Gold on solid Ink/Charcoal where one is used). Over photos and video, eyebrows are White: gold falls to about 3:1 over bright footage.
  - The 4px top bar of the selected package card, and the 2px gold underline on its comparison-table column (v1.10).
  - Star ratings on testimonials and review badges.
  - 1–2px rules and dividers, and the underline on the active navigation item.
  - Small line icons (24px max) on dark backgrounds.
  - The "Most booked" marker (Deep Gold eyebrow) on the recommended package.
  - A 2px gold border or keyline framing one featured portfolio image per section.
- Gold is never used for: body links, secondary or tertiary buttons, headings, body text, large fills, section or card backgrounds, or more than one highlighted card per section.
- **Gold proportion: no more than 10% of any page, measured by visible area across a full scroll (v1.10: the 5% minimum was dropped at the owner's request).** On the light palette, gold is the booking button plus thin accents, and a page with very little gold is correct. Over 10% and gold stops guiding the eye to the booking action. If a page runs over 10%, remove supporting accents first, never the primary button. Never add gold just to raise the share.
- **Look and feel (v1.7): magazine, luxury and Apple, not a media company.** White is the primary surface and Stone (off-white) the secondary; sections alternate between the two. Ink and Graphite are accents only (type, outlines, hairline rules), never section, card or bar backgrounds. Photography and video carry the color, shown full strength without overlays wherever text can sit beside them instead of on them.
- Target proportion per page: 75–85% White/Stone, 10–20% photography and video, Ink only as type and rules, gold under 10%.

**Hard rules**:
- Use only the hex values above. No other colors, no opacity variations except the photo overlay in section 8.
- Contrast minimum: 4.5:1 body text, 3:1 large text and UI (WCAG AA).
- Verified pairs (v1.9 values): Ink on White 18.4:1 · Ink on Stone 16.9:1 · Body Text on White 10.4:1 · Body Text on Stone 9.5:1 · Body Text on Mist 8.6:1 · Muted Text on Stone 5.1:1 · Silver on Ink 10.8:1 · White on Ink 18.4:1 · Ink on Gold 6.97:1 · Gold on Charcoal 6.1:1 · Deep Gold on White 5.05:1 · Deep Gold on Stone 4.6:1 · Error on White 6.5:1 · Success on White 6.3:1.
- Forbidden pairs: White on Gold (2.64:1) · Deep Gold on Mist (4.2:1).

---

## 4. Typography (Locked Sizes — No Stretching)

**Font families** (self-host as WOFF2, `font-display: swap`, only the weights listed):
- Headings: `Libre Baskerville`, Georgia, serif — weight 400 only (italic 400 allowed for one accent word per page, max).
- Body, UI, buttons, prices: `Poppins`, system-ui, sans-serif — weights 400 (Regular) and 600 (SemiBold).
- No other fonts, with one exception: the flip book of series ideas on the Winter offers page uses the typewriter font already on the visitor’s device (`--font-script`), so its pages read as scripts (v1.33). Never use it anywhere else. Libre Baskerville and Poppins are both kept from the Wix theme. Poppins Extra Light stays retired (too thin to read at body sizes), as do Madefor, Helvetica and Inter (used in v1.0–v1.4).
- Poppins has proportional digits only (no tabular figures), so prices are not set with tabular numbers.
- The logo wordmark is artwork, not live text. Never retype it in a web font.

**Exact sizes by breakpoint** (use these px values only):

| Element | Mobile (<640px) | Tablet (640–1023px) | Desktop (≥1024px) | Font |
|---------|-----------------|---------------------|-------------------|------|
| H1 | 34px | 42px | 52px | Libre Baskerville 400 |
| H2 | 28px | 32px | 38px | Libre Baskerville 400 |
| H3 | 22px | 24px | 26px | Libre Baskerville 400 |
| H4 | 18px | 18px | 20px | Poppins 600 |
| Body | 16px | 17px | 18px | Poppins 400 |
| Lead (intro paragraph) | 18px | 19px | 20px | Poppins 400 |
| Small / caption | 14px | 14px | 14px | Poppins 400 |
| Eyebrow | 12px | 12px | 13px | Poppins 600, uppercase, letter-spacing 0.12em |
| Button | 16px | 16px | 16px | Poppins 600 |
| Price | 32px | 36px | 40px | Poppins 600 |

**Hard rules**:
- Font sizes change only at the two breakpoints above. No continuous scaling.
- Forbidden: `vw`, `clamp()` with viewport units, percentage font sizes, any fluid type, and any size not in the table.
- H1 is never more than 3× body size. Each heading level is smaller than the one above it, always.
- One `<h1>` per page. Headings follow order (no skipping from H2 to H6). Never use a heading tag for styling body text.
- Line-height: 1.15 headings, 1.6 body, 1.4 small text.
- Max line length for body text: 68 characters (`max-width: 68ch`).
- Alignment: left-aligned. Centered text only for the hero headline and short section intros (3 lines or fewer). Exception: the editorial hero (Hero D) centers its eyebrow, H1, lead and buttons at every width, Apple style, even where the lead runs past 3 lines on phones. Never center lists or package inclusions.
- No italic body paragraphs. No ALL CAPS except eyebrows.

---

## 5. Spacing, Sizing & Radius (Exact Values Only)

**Spacing scale** (use only these): `4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128px`

**Component sizes**:
- Button height: 48px (large hero button: 56px). Horizontal padding: 28px.
- Input height: 48px.
- Card padding: 24px mobile, 32px desktop.
- Section vertical padding: 64px mobile, 96px desktop. Hero: 96px mobile, 128px desktop.
- Max content width: 1200px. Text-only content: 760px. Full-bleed photography may go edge to edge.
- Grid gap: 24px mobile, 32px desktop.
- Header height: 64px mobile, 80px desktop.

**Corner radius**:
- Buttons, single-line inputs, selects, the region price toggle and other controls: full pill (`border-radius: 999px`). Each region-toggle option is its own pill, 8px apart, so the toggle can wrap on mobile.
- Multi-line text areas: 24px (the same curve as a 48px pill).
- Inputs inside a pill get 24px side padding.
- Cards, images, containers: 4px
- Pills only on the controls listed above; never on cards, images or containers. No circles except avatar photos and 44px round icon buttons.

**Hard rules**:
- All spacing and sizing must use the values above. No arbitrary numbers.
- Related items 8–16px apart. Sections 64–128px apart.
- Generous whitespace is part of the brand. When in doubt, use the larger value.

---

## 6. Buttons & Links

**Primary button (gold, one per screen)**:
`background: #BF9B30; color: #151411; height: 48px; padding: 0 28px; border-radius: 999px; font: 600 16px Poppins;`
Hover: background `#151411`, color `#FFFFFF` on light backgrounds; background `#FFFFFF`, color `#151411` on dark backgrounds.
Label: "Book a shoot" (or "Book [Package Name]" inside the package component).

**Button elevation (v1.9)**: buttons lift off the page with a soft, layered shadow tinted with the hue beneath them (craft rule 16), never grey or black.
- Ink and outline buttons: `--shadow-button: 0 1px 2px rgba(21,20,17,0.10), 0 4px 12px -2px rgba(21,20,17,0.16)`.
- Gold button: `--shadow-gold: 0 1px 2px rgba(138,106,31,0.22), 0 6px 16px -4px rgba(138,106,31,0.45)`. This Deep Gold glow makes it the element that sits highest on the page (Von Restorff).
- Hover: `--shadow-button-hover` (gold: `--shadow-gold-hover`) and a 1px rise (`translateY(-1px)`). Pressing returns the button to rest. Under reduced motion it does not rise.
- Outline buttons have a White fill (not transparent), so the lift shows on Stone. On dark surfaces and over photos, outline buttons stay transparent with no shadow.
- The region toggle pills and the hero pause button use `--shadow-button`. Cards, panels, images, the header and the booking bar stay flat (the `--shadow` hairline at most). The one exception is the selected package card, which uses `--shadow-card-lift` (section 10a).
- **Top light (v1.11)**: light falls on every button from above.
  - Filled buttons (gold, ink, an outline button's ink hover, the selected region pill) get a 1px rim of light along the top edge and a faint shade along the bottom: `--light-top-gold` = `inset 0 1px 0 rgba(255,255,255,0.55), inset 0 -1px 0 rgba(138,106,31,0.35)`; `--light-top-ink` = `inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.25)`.
  - They also get `--sheen`, a White sheen over the top half (24% at the top, gone by 56%), built with eight eased stops (craft rule 6). This sheen is the only gradient allowed besides the photo scrim.
  - White outline buttons get only the bottom shade (`--light-top-white`).
  - The light sits in front of the drop shadow: `box-shadow: var(--light-top-…), var(--shadow-…)`.
  - Text contrast is unchanged or higher, because the sheen only lightens the fill under Ink text.
- Labels never wrap: `white-space: nowrap` (craft rule 5). Under 640px, buttons in a `.button-row` stack full width instead.

**Label case**: buttons, links and navigation use sentence case, written exactly as in the approved copy deck (`docs/copy/`): "Book a shoot", "Compare packages", "Log in", "Send my request". Only proper nouns and package names are capitalized. Where this document and the copy deck differ on wording, the copy deck wins.

**Secondary button (ink)**:
`background: #151411; color: #FFFFFF; border: none;` same size and radius. Hover: `#312F2A`.
On dark backgrounds: `background: #FFFFFF; color: #151411;` Hover: `#EEEAE2`.

**Tertiary button (outline)**:
`background: transparent; color: #151411; border: 1px solid #151411;` Hover: background `#151411`, color `#FFFFFF`.
On dark backgrounds: `color: #FFFFFF; border-color: #FFFFFF;`

**Text link**: `color: #151411; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px;` Hover: thickness 2px. On dark backgrounds: `#FFFFFF`. Body-text links are always underlined. Links are never gold.

**Arrow link** (for "See Photography →" style links in cards): Poppins 600 16px, Ink, with a 16px arrow icon; underline on hover and focus.

**Focus outline (all interactive elements)**: `2px solid #151411`, 3px offset on light backgrounds (2px on form fields); `2px solid #FFFFFF` on dark. Never `outline: none`, form fields included (craft rule 11). Style it with `:focus-visible`. Field borders also turn Ink on focus but keep their 1px width, so nothing shifts.

**Link rules**:
- Same-site links open in the same tab. Never `target="_blank"` internally.
- **App store buttons (v1.20):** outline buttons with the store's own logo (20px, same color as the label) before "App Store" or "Google Play", from `storeButtons` in `design/components.mjs`. Don't redraw the logos or use their brand colors.
- External links (booking portal, App Store, social, press articles, reviews): `target="_blank" rel="noopener noreferrer"`.
- Phone: `href="tel:+16174106689"`. Email: `href="mailto:dronehomemedia@gmail.com"` **[CONFIRM: switch to a domain email?]**
- Buttons are `<button>` or `<a class="button">`. Never a `<div>` with a click handler.
- Every link and button label says what happens. Forbidden: "Click here", "Learn More", "Read More", "Submit", "Send", "Button".

---

## 7. Forms

- Label above the input, Poppins 600 14px Ink. Placeholder text is never a label.
- Inputs: 48px, White background, 1px Silver border (`#C9C6BF`), pill radius (text areas 24px). Focus: 2px Ink border.
- Required fields: asterisk + `aria-required="true"`.
- Error text: `#B3261E`, 14px, directly under the field, with a text explanation (not color alone).
- Success: `#2E6B4F` message with checkmark icon, replacing the form.
- On mobile, inputs and the submit button are full width.
- **Handling**: Netlify Forms (`data-netlify="true"`, honeypot field). Notifications to dronehomemedia@gmail.com.
- **Contact / quote form fields** (keep consistent site-wide): Name*, Email*, Phone*, Brokerage, Property address or town*, Service interest (Listing media package, Video, Drone, Matterport, Virtual staging, Brand marketing, Other), Target shoot date, Message.
- Submit label: "Send my request".
- Error text (per field): "Enter your [field name] so we can reply."
- **Booking** happens on the existing order portal (`listings.dronehomemedia.com`). The site links to it; it does not rebuild it.
- **Newsletter**: a single email field in the footer only. No popups, no timed modals, no exit-intent overlays.

---

## 8. Layout, Imagery & Responsiveness

**Breakpoints** (only these):
- Mobile: max-width 639px
- Tablet: 640px–1023px
- Desktop: min-width 1024px

**Hard rules**:
- Mobile-first. Single column on mobile.
- Minimum tap target 44×44px.
- No horizontal scroll at any width from 320px up.
- Text sizes locked per breakpoint (section 4). Images may scale; text may not.

**Imagery**:
- Use only DHM's own photography and video. No stock. Each image must be real work.
- Every image: `object-fit: cover` inside a fixed aspect-ratio box. Never set both width and height in a way that distorts. Allowed ratios: 3:2 (standard photo), 16:9 (video, hero), 4:5 (portrait/mobile features), 1:1 (team).
- Logos (press, brokerage): `object-fit: contain`, uniform height 28px mobile / 32px desktop, grayscale or single-color Silver/Muted, never stretched.
- Prefer text beside photography to text on it. Hero video plays with no overlay or gradient (v1.7).
- Where text must sit on photography: Ink overlay at 55% opacity (`rgba(17,19,21,0.55)`) or a bottom gradient from transparent to 70% Ink; over video, both together, so white text holds 7:1 or more on every frame. These are the only allowed opacity values.
- Formats: AVIF with WebP fallback via `<picture>`, `srcset` with 640/1024/1600/2400 widths, `loading="lazy"` on everything below the fold, `fetchpriority="high"` on the hero image.
- Hero video: muted, looped, `playsinline`, no audio track, 10–20 seconds, under 6MB; never autoplay with sound. Provide a 44px round pause/play control: solid White with an Ink icon, bottom right of the video, so it reads over any frame without darkening the footage. Export two H.264 MP4s, 1920×1080 (desktop, ≥1024px) and 1280×720 (smaller screens), with 0.5s fades in and out so the loop is seamless. Name files with a version (e.g. `hero-home-2025-1080.mp4`), because `/assets/` is cached for a year.
- The still (`<picture>` with AVIF/WebP/JPEG at 640/1024/1600/2400, `fetchpriority="high"`) loads first and is the LCP image. The video loads after the page, picks its size by screen width and fades in over the still. With `prefers-reduced-motion`, the video is never downloaded; the still stays, with a play button.
- Every image has descriptive, unique `alt` text naming the property type and town where known (e.g., "Twilight exterior of a shingle-style home in Wellesley").

---

### 8a. Section Patterns & Page Blueprints

Every page is built only from these patterns. Variety comes from choosing between options, never from inventing new layouts. Visual reference: the "DHM layout options and page blueprints" whiteboard. **[CONFIRM: option choices — recommended options shown in bold]**

| # | Pattern | Options | Where |
|---|---------|---------|-------|
| 1 | Hero | A full-bleed listing photo, text bottom-left (with overlay) · B split, text 5 / photo 7 · C video reel, centered · **D editorial: full-bleed photo or video first, directly under the header with no overlay (16:9, never taller than the screen below the header; 4:5 on phones), then the H1, lead and buttons centered on White below it (no eyebrow on the Home hero since v1.12)** | D Home and most pages · B Packages, About · C Portfolio only · A only where text must sit on a photo |
| 2 | Proof strip | **A stats band on Stone: Libre Baskerville numerals (H2 size, Ink) over hairline rules, a press row, then a "Trusted by agents at" row of brokerage logos (v1.12)** · B light rating bar + logos | A Home, service pages · B region pages |
| 2B | Mission and vision | **Editorial statement on White (v1.12)**: "Mission" eyebrow (H2), the mission in Libre Baskerville at H2 size, Ink, with hanging quote marks; a Silver hairline; then a "Vision" eyebrow (H3) and the vision in lead-size Body Text. Left-aligned to the container edge, max 880px wide. Wording from `docs/copy/home-mission.md`, word for word | Home only, directly after the proof strip |
| 3 | Featured work | **A mosaic, one large + two** · B horizontal gallery | A Home, region pages · B service pages |
| 4 | Packages | **A photo-topped cards + region toggle** · B plain cards + comparison table | A wherever packages appear · B under A on /packages only |
| 5 | Content split | **A photo 7 / text 5, sides alternate** · B full-bleed photo + floating card · C before/after slider | A default · B one highlight per page · C twilight and virtual staging only |
| 6 | Reviews | **A one large quote** · B three review cards | A Home, About · B Packages, region pages |
| 7 | Closing CTA | **A light band on White, centered, one gold button** · B photo + request form | A ready-to-book pages · B Packages, region pages |
| 8 | Header / mobile bar / footer | One design each | Every page |

**Rhythm rules**:
- Sections alternate White and Stone; never two Stone sections, or the same pattern, back to back. The footer is Stone with a Silver hairline on top. No dark sections (v1.7).
- Photography takes the larger share of every split (7 of 12 columns). At least one full-bleed image per page.
- When Split A repeats on a page, the photo switches sides each time.
- The header's "Book a shoot" is an ink outline whenever another gold button is on screen (the hero, the recommended package card, the closing band, the request form), and gold otherwise. On mobile, the sticky booking bar follows the same rule: it shows whenever no other gold button is on screen, including over a Hero D video, so a booking action is always visible.

**Page blueprints (top to bottom)**:
- **Home**: Hero D (video) · Proof A (with client logos) · Mission and vision (2B) · Work A · Packages A · Split A (photography) · Split A flipped (video) · Reviews A · How it works (3 steps) · Service areas · Split B (portal and app) · Close A · Footer
- **Packages** (`/packages`): Hero B · Packages A + region toggle · Packages B table · Add-ons · Reviews B · Pricing FAQ · Close B · Footer
- **Service pages**: Hero A · Proof A · Split A (what's included) · Work B · Split C (where it applies) · Packages A · FAQ · Close A · Footer
- **Portfolio** (`/portfolio`, v1.12): centered H1 on White · filter chips · masonry grid · full-screen viewer · Close A · Footer.
  - **Data:** everything is rendered by the build from `data/portfolio.json`: photos, alt text, tags, captions and order. Home's Recent work uses the items marked `featured` 1–3, with 1 as the large image. Package card photos (`photo` in `packages.json`) and one-off page photos (`<!-- @photo id classes -->`) come from the same file. Adding a photo is a data edit plus four image files (see `assets/photos/README.md`).
  - **Filter chips:** All, Interiors, Exteriors, Drone, Twilight, Waterfront, Virtual staging, Brand. A chip only appears once a photo has that tag. Chips are pill toggles with `aria-pressed`; the active chip is filled Ink with the top light. They wrap onto more lines on small screens, so every choice is visible (v1.27).
  - **Filtering:** the grid updates in place. The matching photos fade up 16px with a 40ms stagger, and the count updates ("[n] photos", announced politely). Each filter use sends the GA4 event `portfolio_filter`.
  - **Grid:** a CSS-columns masonry with 1, 2 or 3 columns, so photos keep their natural aspect ratio. The caption sits below each photo in small Muted text ("Category · Town"). On hover the image zooms to 103% inside its 4px-radius frame.
  - **Viewer:** a native `<dialog>` on White with the photo framed by `--shadow-card-lift`, the caption and "n / total" below, round 48px White buttons (close, previous, next), arrow keys, swipe, and Escape. It only steps through the currently filtered photos. The URL becomes `/portfolio#id`, so any photo can be linked; Home's Recent work tiles link this way. Focus returns to the tile on close. Without JS, tiles are plain links to the large image.
  - **Loading:** the first three tiles load immediately (the first with high priority) and the rest lazily. WebP comes at 640, 800, 1024 and 1600 with a 1024 JPG fallback. Every image has width and height set, so nothing shifts.
- **Region pages**: Hero A (local photo) · Proof B · Split A (local intro) · Work A (local shoots) · Packages A · Reviews B (local agents) · Towns served · Region FAQ · Close B · Footer
- **About / Our Team**: Hero B · Split A (story) · Proof A · Team grid · Press row · Reviews A · Close A · Footer

---

### 8b. Resource guides (`/resources`, v1.13)

Reference pages for agents. They inform first and sell second, so the answer comes before anything decorative.

- **Hub** (`/resources`): H1, one line and a search field · section menu · Services (one photo card per guide: name and one line, the whole card is the link) · Working with us (home prep guide, app, Working with DHM and FAQs, same cards) · Quick answers (FAQ pattern) · Close A · Footer.
- **Guide** (`/resources/<guide>`): link back to Resources · H1 and one line · section menu · the content · Other guides · Close A · Footer.
- **Few clicks:** each guide is one page with everything on it. No step-by-step pagers. Prices sit in the first section. Only repeated or secondary detail opens on request (FAQ answers, the full social package table, a video style's sheet).
- **Text-led hero:** except for Video styles, these pages have no hero photo and no full-bleed image, so the content starts on the first screen.
- **Section header (v1.19):** every section on every guide uses the same one: H2, left aligned, one to three plain words, then an optional one-line intro, then the same 32px gap (`--head-gap`) to the content. No eyebrow, no other size, no per-page spacing. Details belong in the intro, not the heading ("Shoot day" / "How long we'll be at the property."). The closing section keeps its centered pattern from 7A.
- **Section menu (v1.17, v1.19):** on every guide and the hub, in the same place under the hero. It builds itself from the section headings, so labels and headings always match; a label may shorten a heading ("Orders" for "Find your orders") but not reword it. Plain text headings in a bar that stays under the header, never pills or anything that looks like a button. Muted text, Ink with a 2px Gold underline for the section on screen. Four labels at most, so the row fits a 375px phone without swiping. Pills are only for actions and filters.
- **Download and share (v1.25):** every guide has "Download PDF" and "Share link" as quiet text links under the buttons of the closing section, never in the hero (exception: Video styles has both, v1.38). "Share link" opens the share sheet on phones and copies the link elsewhere.
- **Working with DHM (v1.23):** a welcome letter for first-time clients, sent the day after their booking is confirmed. Never write as if they are still waiting for confirmation. Order: hero · welcome letter with team photo, four stats, client logos, press and quotes · next steps · shoot day · delivery · why DHM · promise and fees · Other guides · Close. It differs from the other guides on this page only (owner request):
  - No link back to Resources. The hero has one gold button, "Open the home prep guide". The gold button is the exception to "always the booking action": this client has just booked.
  - The phone bar is "Open prep guide" (gold) and "Call" (`partials/prep-bar.html`), under the usual one-gold-button rule.
  - Five section menu labels, in the owner's words, so they need not match the headings. On phones they use the 12px size so all five fit.
  - The hero picture is a 16:9 box that takes a video without moving anything: set `hero.video` in `guides/working-with-dhm/content.json`.
  - The team photo, quotes and the edit-request line show a `[TODO]` in the project until they are supplied, and are left out of the published copy.
- **Winter offers (v1.24):** a seasonal guide in Services: Packages (selectable cards with the offer price, then "Normally $X · Save $Y", and the end date) · Lifestyle photos (deck) · Put them to work (tabs with sketches that explain each use) · Video series · How it works · Close. Booking is by email, with one gold "Email us to book" button in the hero. A 9:16 video may sit beside the text it illustrates (`videoBeside`), with controls and a still, never autoplaying. Its phone bar is "Email us to book" and "Call" (`partials/offer-bar.html`), so nobody lands on the regular order form at the regular price. Take the guide down when the offers end.
- **Photo deck (v1.29, replaces the carousel):** `deck` in `design/components.mjs`. One photo in front, the others peek out from behind it on both sides, slightly smaller and darker. It goes round without an end. Click a photo to bring it forward, swipe, or use the outline arrows; the photo that leaves slides over and tucks in behind. It never moves by itself. Only for sample photos; information never hides in a deck.
- **Offer page order (v1.35):** show what the client gets first (photos, video, how to use them), then how it works, then the prices.
- **Video series (v1.37):** sell the result, not how it is made. A wall of four tall panels, side by side: the promo is open, the examples are narrow, and all of them move without sound (short loops, 8 seconds, under 600 KB, no sound track). Pick a panel and it opens with sound while the others stop. "Play with sound" and one pause button for all of them. No autoplay with reduced motion or data saver. Must not look like the photo deck. Four ways to use the finished videos sit under it. Ideas are a flip book: one page each, with only a title and what it is, set like a script page. No videos with swearing.
- **Tabs and photo uses (v1.31):** `tabs` uses the pill chips to swap one panel. Each panel looks like the real thing: an Instagram profile with likes and comments, a website, a postcard or an email. The words inside it explain how to use the photo. The profile picture is a plain outline and the account is "your.account". Every photo opens a white window that explains how to use it. The people in the photos are real clients: never show them with a made-up account, name, caption, quote or website, and never show a photo with a real name, phone number or brokerage logo in it.
- **Link-only guides (v1.21):** a guide marked `"hidden": true` in its `content.json` is left out of the hub, search and other guides, is not indexed, and has a random key in its web address and PDF name. Anyone with the link can open it, so it is not for confidential information. `guides/catalog.json` lists every guide with its access, link and PDF, for staff tools such as DHM Pulse.
- **Title position (v1.19):** the back link and H1 sit at the same height on every guide, with or without a picture beside them.
- **Plans and packages** use the selectable package cards from 10a, without photos.
- **Calculators:** choices on the left, a White summary card on the right (below on phones). The summary always says the result in words as well as numbers.
- **Video styles page (v1.38):** a decision tool for a live brokerage presentation and a one-minute skim. Order: hero (outcome headline, gold "Book a shoot" beside outline "Download PDF" and "Share link", silent montage of DHM's own work with a caption) · three sourced stats on Stone · section menu · Choose your video style (quick picker, goal chips, nine 4:5 tiles) · on-camera card · 4 steps · Close A · Other guides last.
  - **Type:** `big: true` makes section headings, tile text and prices 10–15% larger, so they read from the back of a room. This page only.
  - **Quick picker:** four short questions, each opening the style that answers it.
  - **Tiles** show a clean still cut for the 4:5 frame (no title text, watermark or cropped subject), the format (16:9, 9:16 or both), name, one line, best for and price. One tile may carry a White badge with Deep Gold text and a Gold hairline. When a goal matches one style, its tile opens up to the full width. With a mouse, resting on a tile plays a 5-second silent clip, never the full sample.
  - **Sheet:** a tile opens a full-screen White `<dialog>` with the playing video, a sample switcher, "What it does for you" (Gold rule on the left), inclusions, "Book a shoot" and previous/next style. It opens only on request, has its own address (`/resources/video-styles#reels`), and closes with the button, Escape or the browser's Back. Example 1 always comes before Example 2.
  - **Sample files** live on our own site, never Dropbox or another file-sharing link: H.264 MP4 with faststart, 1080p for landscape (720p when longer than two minutes), 720×1280 for vertical, about 30MB at most, each with its own poster. Videos play whole, never cropped.
  - **On-camera card:** the one Ink card allowed on a page. It is a card inside a White section, not a dark section, so the v1.7 rule still holds.
  - **Numbers** name their source, and the wording says what the source measured.
- **Existing URLs (v1.16):** the home prep guide, Working with DHM and FAQs are resource guides too, but stay at `/home-preparation`, `/working-with-drone-home-media` and `/frequently-asked-questions`.
- **Home prep guide branding tool (v1.16, moved v1.18):** the last section, after the checklists. A short Stone strip under the hero ("Make this guide yours.", outline button "Add your logo") jumps down to it. Form on the left, live preview of the page on the right (below on phones). An agent adds a logo, a name, or both, plus an optional phone or email, and downloads the PDF. "Other versions" links to one with no branding and one with DHM's.
  - The agent's PDF and the unbranded one never mention DHM, including in the file details. Say "the photographer", not "our team", in that checklist.
  - The logo is handled in the browser and never uploaded (`js/brand-pdf.js`, with pdf-lib, loaded only when the form is used). Pale logos get an Ink block behind them.
- **Data:** each guide has its own folder, `guides/<guide>/`, with its words and prices, its page and its PDF, built from the shared blocks in `design/components.mjs` by `scripts/build-all.mjs` (v1.19). `scripts/build-pdfs.mjs` makes the PDFs from the same content (US Letter, White, ink wordmark, brand fonts, no gold buttons), so run it after any content change.
- **GA4 events:** `resource_search`, `video_goal`, `video_sample_play`, `prep_guide_download`, `package_select`.
- **Until launch:** `scripts/export-resources.mjs` makes a standalone copy for its own Netlify site, hidden from search engines. Paths are the same on both, so nothing changes when it merges.

---

## 9. Accessibility, Performance & Code Quality

- Semantic HTML: landmarks (`header`, `nav`, `main`, `footer`), one `<h1>`, ordered headings, lists as `<ul>`/`<ol>`, tables as `<table>`.
- Visible focus states on every interactive element. Skip-to-content link.
- Color is never the only indicator of meaning.
- WCAG 2.2 AA throughout. Respect `prefers-reduced-motion` (no parallax, no autoplay video, fades only).
- Unique `<title>` (≤60 characters) and meta description (≤155 characters) on every page.
- No empty links or buttons; icon-only buttons need `aria-label`.
- Performance budget (mobile, Slow 4G): LCP under 2.5s, CLS under 0.1, total page weight under 1.5MB excluding hero video. No jQuery, no slider libraries, no page builders. Plain HTML, CSS and minimal vanilla JS.
- Motion: fades and 8–16px slide-ups only, 200–300ms, `ease-out`. No bouncing, spinning or parallax.

---

## 10. UX Rules for Drone Home Media

**Every page**:
- Primary CTA: "Book a shoot" (gold, links to the booking portal or the relevant package order form).
- Secondary CTA: "Compare packages" (to `/packages`) or "Call 617-410-6689".
- Header: logo, navigation, "Log in" as a text link, "Book a shoot" gold button. On mobile, a sticky bottom bar with "Book a shoot" and a "Call" button with a phone icon.
- Proof within the first two screens: stats, press logos and Google rating.

**Homepage order**:
1. Hero: full-bleed real listing photo or video, H1, one-line value statement, "Book a shoot" + "Compare packages".
2. Proof strip: 20,000+ homes · 2,000+ agents · Since 2015 · next-business-day delivery; press logos.
3. Featured work: 3–6 listings from the portfolio, large images, property type + town.
4. Packages component (section 10a).
5. Services grid: Photography, Video, Drone, Twilight, Floor Plans, Matterport, Virtual Staging, Brand Marketing — each card links to its page.
6. Testimonials: 3 agent quotes with name, brokerage and photo, plus Google rating.
7. How it works: Book online → We shoot → Next-business-day delivery in your portal.
8. Service areas: regions linked to their pages.
9. Client portal and app (short).
10. Closing CTA on a dark section.

**10a. Packages component (replaces the current section)**:
- Three columns on desktop, stacked under 1024px (v1.27). Order: Starter, Essentials, Signature.
- Each card: package name (H3), one-sentence "best for" line, price, savings as a small line under the price ("Save $151 vs. booking separately"), key inclusions list, delivery time, and a button labeled "Book [Package]".
- **Prices (from Aryeo, "All Other Companies" rate — the public default)**:

| Package | Price | Savings shown | À la carte value |
|---------|-------|---------------|------------------|
| Starter | **[CONFIRM]** | $151 | — |
| Essentials | $799 | $151 | $950 |
| Signature | $1,149 | $251 | $1,400 |

- **Regional pricing**: Aryeo also has a "CT & Western MA" rate (Signature $999). Show a two-option toggle above the cards — "Eastern MA, RI & NH" / "Connecticut & Western MA" — that swaps prices live. Default to the Eastern MA rate. **[CONFIRM: Starter and Essentials CT & Western MA prices, and whether any other rate groups should be public]**
- Prices live in one data file (`/data/packages.json`) so they can be updated in one place and reused by the comparison table, region pages and `Offer` schema.
- **Booking**: buttons link to the Aryeo order form. The current form is shared by all packages; if separate Aryeo order forms are created per package, swap each button's link in `packages.json`. **[CONFIRM: per-package order form links]**
- **Recommended package: Signature (v1.10, confirmed by the owner).** It carries the "Most booked" eyebrow in Deep Gold, and the eyebrow stays on Signature whichever card is selected.
- **Selectable cards (v1.10)**: the package cards work as one choice. Signature is selected on load. Clicking or tapping anywhere on a card selects it; keyboard users arrow through visually hidden radio buttons, each named by the package's H3, and the whole card shows the focus ring. Only one card is selected at a time:
  - **Selected card (v1.11, stronger):** White, 1px Ink keyline, 4px Gold top bar, raised 16px and scaled to 102%, price at 106%. Its shadow is `--shadow-card-lift`: `0 2px 4px rgba(21,20,17,0.06), 0 16px 32px -12px rgba(21,20,17,0.20), 0 40px 80px -24px rgba(138,106,31,0.38)`, a warm lift plus a Deep Gold glow. Its "Book [Package]" button is the section's only gold button.
  - **Other cards:** White, Silver border, flat, outline buttons, and stepped back to 97% so the selected card stands forward. On hover they come up to 98.5%, the border turns Ink and the cursor is a pointer.
  - **Animation:** on select, the gold bar draws in from the left (450ms ease-out). The card lifts on `--ease-spring` (`cubic-bezier(0.34,1.4,0.64,1)`, 450ms), a small overshoot that settles. The button colors cross-fade, and the card left behind settles back. On a visitor's pick (not on page load), a gold ring pulses once outward from the card, 16px over 800ms. With reduced motion there is no lift or scale; the keyline, bar, shadow and gold button still change, and there is no ring pulse.
  - **Follow-on effects:** on `/packages`, the comparison table highlights the same column (Stone cells, 2px gold underline on the header), and the book buttons under the table move their gold to match. Under 1024px the cards are stacked and the selected one is marked by its keyline, gold bar and glow, without the lift.
  - **Tracking:** each user selection sends the GA4 event `package_select` with the package id.
  - No Ink-filled cards.
- The full comparison table is always visible on `/packages` (section id `compare`); the Home packages section links to it with "Compare every feature" (`/packages#compare`). The table (rows: photos, drone photos, floor plans, walkthrough video, cinematic video, agent on camera, vertical reels, property website, delivery time). Checkmarks in Success green with text labels for screen readers.
- Add-ons appear on `/packages` only, as a section of cards ("Add to any package"): name, one line and price, rendered from `data/packages.json`. Rush delivery is not listed until the copy deck adds it. The Home packages section has no add-ons row.
- Card wording ("best for", inclusions, delivery) and the comparison rows also live in `data/packages.json`, matching the copy deck word for word.
- If prices vary by home size, a square-footage selector above the cards updates all prices live. **[CONFIRM: pricing by sq ft?]**
- Inclusions are left-aligned lists, never centered paragraphs.

**Content rules**:
- No placeholder or lorem ipsum in final output. Where content is missing, use a clearly marked `[TODO: ...]` and list it in the build notes.
- Reuse strong live-site copy (package inclusions, service descriptions); rewrite hype language to match the voice in section 1.

---

### 10b. UX laws (v1.9)

Every page and component is checked against these twenty laws. "On the site" says how DHM applies each one; a new page or component must do the same.

| # | Law | What it means | On the site |
|---|-----|---------------|-------------|
| 1 | Aesthetic-usability effect | People see attractive designs as easier to use and more trustworthy, and forgive small flaws in polished interfaces. | Polish is a requirement, not decoration: locked type scale, one hue for all neutrals, real DHM photography only, no stray alignment edges (10c rule 1). |
| 2 | Law of proximity | Things placed close together read as one group; spacing creates relationships without labels. | Spacing scale only. Label to field 8px, field to field 24px; heading to its text 16px, section to section 64–96px. Nav links sit at least 8px apart so each reads on its own. |
| 3 | Von Restorff (isolation) effect | Among similar items, the one that stands out gets noticed and remembered. | One gold button per screen, and it is the only element with a gold glow. One recommended package (Ink keyline, gold top border, "Most booked"). |
| 4 | Zeigarnik effect | Unfinished tasks stay in mind; progress and open checklists encourage completion. | Not used for persuasion. Applies to the booking flow (Aryeo) and any future multi-step form: show the step count. The request form is one short step and does not need it. |
| 5 | Tesler's law | Complexity can't be removed, only moved. Move it onto the system. | The chosen pricing region is remembered across pages. The booking-date field blocks past dates. Prices render from one data file. |
| 6 | Law of Prägnanz | People read visuals in the simplest, most orderly way. | Simple shapes: full pills for controls, 4px cards, hairline rules, a 12-column grid. No decorative blobs or overlapping layers. |
| 7 | Serial position effect | People remember the first and last items best. | Every page starts with the strongest proof (hero video, stats) and ends with the booking action (closing band or request form). Nav order puts listing media first; "Book a shoot" is last in the header. |
| 8 | Progressive disclosure | Show essentials first; reveal secondary detail on request. | FAQ answers open on request (`<details>`). Nav sub-pages sit in dropdowns. Home shows three package cards and links to the full comparison; add-ons appear only on `/packages`. |
| 9 | Law of common region | Items inside a shared boundary or background read as a group. | Package cards, add-on cards and the request form each have their own White card with a Silver border; sections alternate White and Stone so each band reads as one unit. |
| 10 | Goal-gradient effect | Effort rises as the goal nears; visible progress speeds completion. | The request form asks for four required fields only, marked up front, with the send button right after. Any future multi-step flow shows progress ("Step 2 of 3"). |
| 11 | Law of similarity | Things that look alike are expected to work alike. | One style per role: every primary action is the same gold pill, every secondary an outline pill, every text link underlined Ink. Nothing that isn't a button looks like one. |
| 12 | Recognition over recall | Seeing options beats remembering them. | Prices for the selected region are always shown, not described. The comparison table's plan names stay in view while it scrolls down on phones. The service field is a list, not free text. |
| 13 | Pareto principle | About 80% of value comes from 20% of features. | The booking action, packages and proof get the most space on every page. Secondary services sit in one compact row. |
| 14 | Occam's razor | Choose the simplest solution that works; remove what doesn't help. | No auto-playing sliders, popups or chat widgets. No progress bar on a one-step form. Plain HTML/CSS/JS. |
| 15 | Parkinson's law | Tasks expand to fill the time allowed. Make steps faster than expected. | Short forms with `autocomplete` on every contact field, smart defaults (service, region), no account needed to request a quote, booking in one click from any screen. |
| 16 | Uniform connectedness | Visually connected items (lines, frames, shared backgrounds) read as more related than items that are only close. | The three "How it works" steps sit on one continuous Ink line. The proof stats share one hairline row. |
| 17 | Paradox of the active user | People skip manuals and start using right away. | Guidance sits where it is needed: the note under the region toggle, error messages under each field, labels that say what happens ("Send my request"). No tours or intro overlays. |
| 18 | Cognitive load | The total mental effort an interface demands. | One idea per section, one primary action per screen, clear labels, sentence case, 68-character line length, no jargon. |
| 19 | Default effect | People keep pre-selected options. Defaults must be honest and help the user. | Region defaults to Eastern MA (the public rate) and then to the visitor's last choice. The request form defaults to "Listing media package", the most common request. Never pre-select a paid add-on, newsletter sign-up or upsell. |
| 20 | Peak-end rule | Experiences are judged by their peak and their end. | The peak is the full-strength hero video; the end of every page is a calm, clear booking band. Form success shows an inline confirmation that says what happens next. |

### 10c. Design craft rules (v1.9)

| # | Rule | Standard | On the site |
|---|------|----------|-------------|
| 1 | Fewer alignment lines | Align to as few edges as possible. A stray edge a few pixels off is noise. | Everything aligns to the container edge (24px mobile, 32px desktop) or the center. Fieldset legends have zero padding so they line up with the content below them. |
| 2 | Meta tags and preview image | Real title, meta description and Open Graph tags with a preview image on every page. | Each page has a unique `<title>`, description, canonical, `og:title/description/url/image` (1200×630, `assets/photos/og-*.jpg`, with `og:image:alt`) and `twitter:card` `summary_large_image`. |
| 3 | 24 fps or more | Animations, GIFs and video loops run at 24 fps or more. | The hero loop is 23.976 fps (film-standard 24p), exported from the original at its native rate. Never drop frames to save weight; cut length or resolution instead. |
| 4 | All shades the same hue | Neutrals come from the main brand hue. Cool or mixed greys on warm pages look generic and AI-made. | All neutrals share the warm hue of about 43° (section 3). New greys are not allowed. |
| 5 | Buttons on one line | Labels never wrap: nowrap, shorter labels, or stack full width on small screens. | `.button { white-space: nowrap }`. Under 640px, button rows stack full width. If a label won't fit at 320px, shorten it in the copy deck. |
| 6 | Eased gradients | Gradients get extra color stops along an ease curve, so there is no visible edge. | The only allowed gradient is the photo scrim (section 8). It must use at least 8 stops on an ease-out curve, e.g. `rgba(21,20,17,.55) 0%, .53 9%, .48 19%, .41 29%, .33 40%, .24 52%, .15 65%, .07 79%, .02 91%, 0 100%`, never a two-stop linear fade. |
| 7 | Slashed zeros in code | Codes and IDs use `font-variant-numeric: slashed-zero`. | Set on `code`, `kbd` and `.code` (order numbers, MLS IDs, promo codes). The self-hosted Poppins subset has no OpenType features, so it shows a plain zero until a font with the `zero` feature is added. |
| 8 | Fade overlaps as a group | When overlapping items fade, set opacity on the wrapper, not each item. | No overlapping fades yet. The hero video fades as one element over the still. Any future group (stacked thumbnails, badges) fades on its parent. |
| 9 | Highlights stick out | Active and selected states grow outward (outline, shadow, offset) instead of adding padding that moves content. | Focus rings sit outside (`outline-offset`). Field borders change color, not width. Hover lift uses `transform`, so nothing reflows. The selected region pill changes fill only. |
| 10 | Use the design system | Semantic colors map to design-system tokens. | Components use only CSS custom properties from `:root` (`--ink`, `--gold`, `--shadow-button`...). Raw hex values appear only in the token block. |
| 11 | Keep the focus ring | Never remove focus outlines. Style them with `:focus-visible` (WCAG 2.4.7). | 2px Ink ring on every interactive element, form fields included; White on dark. |
| 12 | Nothing scrolls sideways | Use `overflow-wrap: anywhere` and `min-width: 0` on flex and grid children. Don't just hide overflow on body. | No `overflow-x: hidden` on body or html. Text elements use `overflow-wrap: anywhere`; no section needs a sideways swipe either (v1.27): cards stack, chips wrap and comparison tables fit every column. The photo deck moves by tap or swipe, and never moves the page. Checked from 320px up. |
| 13 | No thin small text | No thin or extra-light weights on small text. | Only Poppins 400 and 600 and Libre Baskerville 400 are loaded. Text under 16px is never lighter than 400. |
| 14 | Urgency in words | Never rely on color alone; add words or icons (WCAG 1.4.1). | Errors are red and say what to fix in words ("Enter your email so we can reply."). Success adds a check icon and a sentence. Comparison checks carry "Included" text. Gold is never the only signal of the recommended package: it also says "Most booked". |
| 15 | Full screens in svh | Use `100svh`, not `100vh` or `100dvh`. | The hero video caps at `calc(100svh - header)`, so the mobile address bar never hides the bottom. |
| 16 | Tint shadows on color | Tint shadows with a darker version of the background's hue, never pure grey or black. | All shadow tokens use warm Ink `rgba(21,20,17,…)`; the gold button's shadow uses Deep Gold `rgba(138,106,31,…)` (section 6). |
| 17 | Hang the quote marks | Opening quote marks hang outside the text edge (optical margin alignment). | `blockquote { hanging-punctuation: first last }` (Safari), plus a `.hang` span with a −0.42em indent around the opening mark for other browsers. Use it on every review once real quotes arrive. |

---

## 11. Absolute Don'ts

- Do not invent colors, fonts, sizes, spacing, radii or opacity values.
- Do not put more than one gold button on a screen, use white text on gold, or let gold exceed 10% of a page.
- Do not use fluid/vw text or any font size outside section 4.
- Do not use pills outside buttons, inputs and toggles, shadows other than the tokens in section 6 (buttons and floating controls only; cards stay flat), untinted grey or black shadows, gradients other than the photo overlay, or glassmorphism.
- Do not stretch or distort any image or logo.
- Do not hide horizontal overflow on `body` or `html`. Fix the element that overflows.
- Do not use `100vh` or `100dvh`. Full-screen heights use `100svh`.
- Do not add popups, modals on load, chat widgets or cookie walls that cover content.
- Do not open internal links in a new tab.
- Do not create clickable divs.
- Do not use "Click here", "Learn More", "Book Now" (use "Book a shoot"), or ALL CAPS headings.
- Do not use stock photography.
- Do not produce generic AI-looking layouts (icon-in-circle feature grids, gradient blobs, three identical centered cards with no hierarchy).

---

## 12. Business Facts & Site Map

**Contact (use exactly)**:
- Phone: 617-410-6689, `tel:+16174106689`
- Email: dronehomemedia@gmail.com **[CONFIRM: domain email]**
- Address: 32 John H. Finley III Way, Framingham, MA 01701 (confirmed; matches the Google Business Profile). Update any directory listing that still shows Sturbridge.
- Hours: Monday to Friday, 9 AM to 5 PM (owner, 2026-12-23). The Google Business Profile showed 8 AM on Monday; update it to match. Never promise a person "anytime".
- Team: all employees, no contractors. Write "a full staff of employees", never "W-2" (owner, 2026-12-23).
- Delivery: always write "next business day", never "next day" or "by morning" (owner, 2026-12-23).
- Booking platform: Aryeo. Order form: https://listings.dronehomemedia.com/order-forms/019e279e-25cb-7202-bb4a-36b85215614d
- Client log in: https://listings.dronehomemedia.com/login
- Client portal: https://listings.dronehomemedia.com/portal
- iOS app: https://apps.apple.com/us/app/drone-home-media/id6450371630
- Social: Instagram, Facebook, LinkedIn, YouTube **[CONFIRM: exact profile URLs]**
- Google Analytics 4 Measurement ID: `G-N1LMWRQWHC`
- Verification meta tags (copy exactly into every page `<head>`; read from the live Wix site):
  - `<meta name="google-site-verification" content="pB6zeiRhNGTPNBxFagzajMulooWJ3QR_WVYIKWoXkZk">`
  - `<meta name="msvalidate.01" content="9EF4194C8562C7CABD58D1A54EDEB8FD">` (Bing)
  - `<meta name="p:domain_verify" content="dba91176a855b4c6a0f238d585f6140e">` (Pinterest)
- Google rating: 5.0★, 30 reviews. Google category: Photographer (consider adding "Real estate photographer" as a category in the Business Profile).
- Photography and video: all images on the site are owned by DHM. Use only DHM work; the owner will supply a curated set.

**Service area**: All of Massachusetts (Greater Boston, Worcester County, Western MA, Cape Cod & Islands), Rhode Island, Connecticut, southern New Hampshire and Vermont.

**Main navigation**:
- Listing Media: Photography, Video, Drone, Floor Plans, Matterport, Virtual Staging
- Packages
- Portfolio (new)
- Brand Marketing: Social Media Management, Content Production, Digital Brand Audits
- About: Our Team, Service Areas, Resources, FAQs, Blog, Contact
- Log in (text link) · Book a shoot (gold button)

**Live URL list (preserve exactly, served as `/slug/index.html` on Netlify)**:

| URL | Page | Action |
|-----|------|--------|
| `/` | Home | Keep |
| `/services` | Services overview | Keep |
| `/real-estate-photography` | Photography | Keep (add H1) |
| `/video-production` | Video Production | Keep |
| `/video-options` | Video options | Keep **[CONFIRM: merge into /video-production?]** |
| `/real-estate-virtual-staging` | Virtual Staging | Keep |
| `/real-estate-floor-plans` | Floor Plans | Keep |
| `/matterport` | Matterport | Keep |
| `/brand-marketing` | Brand Marketing | Keep |
| `/social-media-management` | Social Media Management | Keep |
| `/create-package` | Content Production | Keep |
| `/digital-brand-audits` | Digital Brand Audits | Keep |
| `/build-package-social-media-marketing` | Build Package | Keep |
| `/accelerate-package-social-media-marketing` | Accelerate Package | Keep |
| `/signature-package-social-media-marketing` | Signature Package (social) | Keep |
| `/about` | About | Keep (fix title) |
| `/our-team` | Our Team | Keep |
| `/contact-us` | Contact | Keep |
| `/areas-we-serve` | Service Areas | Keep (link all regions) |
| `/boston-real-estate-photography` | Region: Greater Boston | Rewrite to template |
| `/worcester-county-real-estate-photography` | Region: Worcester County | Rewrite to template |
| `/real-estate-photography-western-massachusetts` | Region: Western MA | Rewrite to template |
| `/cape-cod-real-estate-photography` | Region: Cape Cod & Islands | Rewrite to template |
| `/rhode-island-real-estate-photography` | Region: Rhode Island | Rewrite to template |
| `/connecticut-real-estate-photography` | Region: Connecticut | Rewrite to template |
| `/frequently-asked-questions` | FAQs | Keep (add FAQ schema) |
| `/blog` | Blog | Keep |
| `/case-studies` | Case studies | Keep **[CONFIRM: blog or case studies? Fix footer link]** |
| `/home-preparation` | Home Prep Guide | Keep |
| `/working-with-drone-home-media` | Working With DHM | Keep |
| `/terms-and-conditions` | Terms | Keep |
| `/accessibility-statement` | Accessibility | Keep |
| `/redfin` | Unknown | **[CONFIRM: purpose]** |
| `/blank-18` | "Coming Soon" website design | 301 → `/brand-marketing`; remove from sitemap |
| `/packages` | Packages (new) | New |
| `/portfolio` | Portfolio (new) | New |
| `/resources` and `/resources/<guide>` | Resource guides (new) | New |
| Blog post URLs | From blog-posts-sitemap.xml | Keep all **[TODO: export list]** |

**Region page template**: H1 "[Region] Real Estate Photography & Video"; intro naming specific towns and neighborhoods; property types common there (e.g., Back Bay brownstones, Cape shingle-style, Newport waterfront); 3–6 portfolio images from that region; packages summary with link to `/packages`; one testimonial from an agent in that region; 4–5 region-specific FAQs; list of towns served; closing CTA. Minimum 600 words of unique content. Never swap-the-name duplicates.

---

## 13. Living Document & Change Propagation (Critical)

This document is a living guide.

**One place for styles (v1.19):** fonts, colors, text sizes, button sizes, corners and spacing are set only in `design/styles/01-tokens.css`. Pages, PDFs and scripts read them from there; never write one of these values anywhere else.

**Hard rule for the AI**:
- If the user requests a design, spacing, color, typography, component or functional change for any reason, the AI must:
  1. Make the change on the site.
  2. Immediately update this guidelines document with the new rule so future pages stay consistent.
- Changes apply **site-wide by default**.
- Only limit a change to one page if the user explicitly says "only this page", "just the homepage", or similar.
- After updating the document, confirm the new rule in the reply and add a line to the Change Log (section 16).

---

## 14. SEO Migration Rules (Critical)

**Preserve existing URLs**:
- Keep every URL in section 12 exactly the same (they are already indexed).
- Do not change slugs unless the user explicitly asks.
- Start from existing titles and meta descriptions; fix broken ones (e.g., "About | My SiteAbout Us").

**Redirects**:
- Any changed URL gets a permanent 301 in Netlify `_redirects`, pointing to the closest matching page.
- Never redirect multiple old URLs to the homepage. No redirect chains.
- Keep redirects live at least 1 year (preferably indefinitely).

**On-page**:
- One H1 per page containing the page's main keyword and, for region pages, the region.
- Canonical tag on every page. `robots.txt` and XML sitemap at launch.
- Structured data: `LocalBusiness` (name, address, phone, geo, service area, hours, sameAs social links), `Service` for each service page, `Offer` for each package with price, `AggregateRating`/`Review` only for reviews that are visible on the page, `FAQPage` on FAQ sections, `BreadcrumbList` site-wide.
- Name, address and phone must match the Google Business Profile character for character.

**Launch & monitoring**:
- Keep the Google, Bing and Pinterest verification tags from section 12 so ownership carries over without re-verifying.
- **Reviews**: 30 reviews against 20,000+ homes is the biggest local-SEO gap. Add a review request to the Aryeo delivery email linking to the Google review form, and show live reviews on the site.
- Submit the new sitemap after launch. Monitor 404s and indexing for the first 2 weeks.
- Expect temporary ranking movement while Google recrawls.

**Analytics**:
- GA4 on every page, in the `<head>`. Track as conversions: clicks on any "Book" button, phone clicks, form submissions, App Store clicks.

---

## 15. Quick AI Prompt (Copy & Paste Exactly)

```
Follow the Drone Home Media Brand, Design & Coding Guidelines v1.38 exactly. No deviations.

Colors only: #151411 ink, #23211C charcoal, #312F2A graphite (ink hover only),
#42403A body text, #6B6860 muted, #FFFFFF white (primary bg), #F7F5F0 stone (secondary bg),
#EEEAE2 mist,
#C9C6BF silver, #BF9B30 gold, #8A6A1F deep gold (text on white/stone only),
#B3261E error, #2E6B4F success.
GOLD RULE: one gold button per screen, always the booking action, ink text on gold.
LIGHT PAGES: White and Stone surfaces only; ink is an accent, never a background.
Gold stays under 10% of each page (no minimum): eyebrows, dark-section stats, star ratings,
thin rules, active nav underline, small icons on dark, recommended-package marker.
Never white text on gold. Links, headings and body text are never gold.

Fonts: Libre Baskerville 400 headings, Poppins 400/600 everything else. Locked sizes:
Mobile:  H1 34 H2 28 H3 22 Body 16
Tablet:  H1 42 H2 32 H3 24 Body 17
Desktop: H1 52 H2 38 H3 26 Body 18
Buttons 16px Poppins 600. Eyebrows 12–13px uppercase 0.12em. No vw, no clamp, no fluid text.

Spacing only: 4,8,12,16,24,32,40,48,64,80,96,128px.
Radius: full pill for buttons, inputs and toggles (text areas 24px), 4px cards/images.
Buttons 48px tall, never wrap, warm-tinted lift shadow (gold button: deep-gold glow).
Focus: 2px solid ink (white on dark); never remove it. Header logo: stacked wordmark, 32px.
Apply the UX laws (10b) and design craft rules (10c).
Images: object-fit cover in fixed ratios (3:2, 16:9, 4:5, 1:1). Never stretched.
Only DHM's own photography. No popups.

Packages: Starter, Essentials, Signature with prices, recommended tier marked,
per-package booking links, compare table, add-ons.
Primary CTA "Book a shoot" (sentence case labels, as in docs/copy). Never "Learn More", "Click here" or "Book Now".
Internal links same tab. External target="_blank" rel="noopener noreferrer".
Semantic HTML, one H1, WCAG AA, LCP < 2.5s mobile.
Preserve all URLs in section 12; 301 any changes. Netlify Forms. GA4 G-N1LMWRQWHC + verification tags on every page.
Logos from /assets/logo only (Ink on light, White on dark). Prices from /data/packages.json.
Build every page only from the section patterns and blueprints in 8a.
No placeholder text. No generic AI look.

IMPORTANT: If I request any design or functional change, update this guidelines document
with the new rule so it applies site-wide unless I say "only this page".
```

---

## 16. Change Log

- **v1.38** (2026-12-24): Video styles becomes a decision tool: outcome headline, stats, quick picker, badges, formats, benefits, larger type, on-camera card; sample videos move from Dropbox to our own site (owner request, section 8b).
- **v1.37** (2026-12-24): The video stage becomes a wall of moving panels, so it no longer repeats the photo deck (owner request, section 8b).
- **v1.36** (2026-12-24): Video section becomes a stage: the promo plays by itself in front of the example videos (owner request, section 8b).
- **v1.35** (2026-12-24): Winter offers order is photos, video series, ideas, put them to work, how it works, then packages (owner request, section 8b).
- **v1.34** (2026-12-24): Video section simplified to the promo, ways to use the videos and examples; the scripts become a flip book of ideas (owner request, section 8b).
- **v1.33** (2026-12-24): Video section rebuilt as a series player, a month of posts and scripts to pick from; typewriter font for scripts only (owner request, sections 4, 8b).
- **v1.32** (2026-12-24): The examples look like Instagram, a website, print and email again; their copy explains how to use the photos (owner request, section 8b).
- **v1.31** (2026-12-24): Example accounts and the agent picker removed; each photo now explains a way to use it (owner request, section 8b).
- **v1.30** (2026-12-24): Six example agents to pick from in "Put them to work" (owner request, section 8b).
- **v1.29** (2026-12-24): The photo carousel becomes a looping deck of cards; the example Instagram profile opens its posts (owner request, section 8b).
- **v1.28** (2026-12-24): Lifestyle portraits added to the Winter offers carousel and mockups; carousel frame is 4:5 on phones, and the arrows move a screen of photos at a time (owner request).
- **v1.27** (2026-12-24): No side scrolling on phones, on any page: package cards stack, chips wrap, comparison tables fit the screen, section menus show every label, the carousel shows one photo at a time (owner request).
- **v1.26** (2026-12-24): Winter offers gains a photo carousel, tabs with mockups, the process and an end date (owner request, section 8b).
- **v1.25** (2026-12-24): "Download PDF" and "Share link" moved from the hero to the closing section on every guide (owner request, section 8b).
- **v1.24** (2026-12-24): Winter offers guide, and a vertical video block for guides (owner request, section 8b).
- **v1.23** (2026-12-23): Working with DHM is now a first-time client welcome letter, with its own hero button, phone bar and five-label menu, social proof near the top, and a hero box ready for a video (owner request, section 8b).
- **v1.22** (2026-12-23): Working with DHM rebuilt as a welcome and onboarding page (owner request, section 8b).
- **v1.21** (2026-12-23): Share link button on every guide, and link-only guides (owner request, section 8b).
- **v1.20** (2026-12-23): Apple and Google Play logos on the app store buttons (owner request, section 6).
- **v1.19** (2026-12-23): One section header and one section menu on every resource guide, with matching labels and the same spacing and title position (owner request, section 8b). All UI/UX rules and styles now live in `design/`, with every font, color, size and gap in `design/styles/01-tokens.css`; the PDFs and the logo tool read the same file. Each guide has its own folder in `guides/`. This document moved from `docs/` to `design/guidelines.md`.
- **v1.18** (2026-12-23): On the home prep guide, the checklist now comes first and the branding tool last, with a short strip at the top that jumps to it (owner request, section 8b).
- **v1.17** (2026-12-23): The section menu on resource guides is now plain text headings instead of pills, with at most four labels (owner request, section 8b).
- **v1.16** (2026-12-23): The home prep guide, Working with DHM and FAQs joined the resource guides, at their existing URLs. Agents can put their own logo or name on the home prep guide PDF (section 8b).
- **v1.15** (2026-12-23): Every resource guide has a PDF, made from the same data. Reels are delivered in 2–3 business days, other video in 3–5 (owner).
- **v1.14** (2026-12-23): Resource guides simplified at the owner's request. The hub is now photo cards in two groups, without the sub-links. Video styles is now a gallery filtered by goal, with hover previews and a full-screen sheet per style, replacing the price table and long list. The full social package table opens on request (section 8b).
- **v1.13** (2026-12-23): Added the resource guides (section 8b): a searchable hub and five guides. "Resources" added to the About menu and the footer. 9:16 boxes allowed for vertical video samples on these pages only (dropped in v1.14).
- **v1.12** (2026-12-15): At the owner's request, the "Listings, elevated." eyebrow is removed from the Home hero. A Mission and vision band (pattern 2B) now sits after the proof strip, using the owner's wording. Home sections after it swap White and Stone so they still alternate. The proof strip gains a "Trusted by agents at" row of eight brokerage logos, recolored to Muted and sized to equal visual area: one row on desktop, a 2-column grid on phones and 4 columns on tablets. Portfolio is now data-driven (`data/portfolio.json`) with filter chips, a masonry grid and a full-screen viewer (section 8a). The owner's new photography is used for Home's Recent work, the package cards, the photography and video splits, and the Packages hero and request photo.
- **v1.11** (2026-12-15): Top light added to buttons: a 1px rim of light along the top edge, a faint bottom shade, and an eased sheen on filled buttons (section 6). The selected package pops more: it rises 16px, scales to 102% and gets a Deep Gold glow. The other cards step back to 97%, and a gold ring pulses once when a visitor picks a card (section 10a).
- **v1.10** (2026-12-15): Gold proportion minimum dropped; gold is now capped at 10% with no floor (section 3). Signature is the recommended ("Most booked") package and is selected on load. Package cards are now selectable: the selected card lifts with a spring animation, draws a 4px gold top bar, and takes the section's gold button. The comparison table column and the under-table buttons follow the selection. Added the `--shadow-card-lift`, `--ease-spring` and `--dur-select` tokens (sections 3, 6, 10a).
- **v1.9** (2026-12-15): Header logo changed to the stacked wordmark at 32px on every screen; the desktop nav links now share the free width (section 2). Buttons get warm-tinted layered shadows and a 1px hover lift. The gold button gets a Deep Gold glow, and outline buttons get a White fill (section 6). Added 10b (20 UX laws) and 10c (17 design craft rules), each saying how the site applies it. Changes made to apply them:
  - Ink, Charcoal, Graphite and Body Text re-hued from cool grey to the brand's warm hue (section 3).
  - Focus rings kept on form fields.
  - No hidden overflow on body.
  - Button labels never wrap.
  - Open Graph and Twitter tags, with a 1200×630 preview image, on every page.
  - FAQ answers open on request.
  - The How it works steps are joined by one line.
  - On phones, the comparison table's row labels stay in view while it scrolls.
  - The region choice is remembered across pages.
  - The booking-date field blocks past dates.
  - The request form defaults to "Listing media package".
  - Blockquotes hang their opening quote marks.
  - The region toggle legend is aligned to the content edge.
- **v1.8** (2026-12-14): Hero D reordered at the owner's request: the promo video comes first, full-bleed under the header and capped at the screen height, with the headline section below it (section 8a). Mobile booking bar now shows whenever no other gold button is on screen, matching the header button, so the first screen always has a booking action (section 8a).
- **v1.7** (2026-12-14): New direction at the owner's request: magazine, luxury and Apple rather than a media company. White is the primary surface and Stone (off-white) the secondary; Ink, Graphite and Charcoal become accents only, with no dark sections (section 3). Home hero is the new Hero D: centered text on White above a full-bleed video with no overlay (section 8a). Proof strip, closing band, footer and mobile booking bar moved to White/Stone. Proof numbers set in Libre Baskerville. Recommended package is a White card with an Ink keyline. Secondary package buttons are outlines. Gold proportion minimum marked [CONFIRM].
- **v1.6** (2026-12-14): Home hero video added from the owner's 2025 reel (seconds 5–25). Hero video spec expanded: two sizes, versioned filenames, still image as LCP, reduced-motion behavior, round pause control (section 8). Over video, the 55% overlay and bottom gradient are combined. Eyebrows over photos and video are White instead of Gold (section 3).
- **v1.5** (2026-12-14): Body and UI font changed from Inter to Poppins 400/600 at the owner's request (section 4); Libre Baskerville headings unchanged; Poppins has no tabular figures, so prices drop that rule. Buttons, inputs, selects and the region toggle changed from 2px corners to full pills, text areas 24px; each toggle option is now its own pill (sections 5, 6, 7, 11). Desktop header: nav items 12px apart and never wrap, header items 16px apart, and the logo never shrinks, so the wider font fits at 1024px.
- **v1.4** (2026-12-14): Copy deck `docs/copy/home-and-packages.md` approved and applied. Button, link and navigation labels switched to sentence case to match it ("Book a shoot", "Compare packages", "Log in", "Send my request"), and the copy deck now wins on wording (section 6). Header and mobile-bar gold behavior extended to every in-page gold button (section 8a). Comparison table always visible on `/packages`; add-ons moved to their own `/packages` section; card and table wording kept in `data/packages.json` (section 10a). Request-form error text added (section 7).
- **v1.3** (2026-12-13): Added section 8a: eight section patterns with layout options, rhythm rules, header gold-button behavior, and section-by-section blueprints for Home, Packages, service, Portfolio, region and About pages. Matches the layout whiteboard.
- **v1.2** (2026-12-13): Gold proportion changed from under 5% to a 5–10% range per page. Added the list of supporting gold accents (eyebrows, dark-section stats, star ratings, thin rules, active nav underline, small icons on dark, featured-image keyline). One gold button per screen and ink text on gold are unchanged.
- **v1.1** (2026-12-13): Logo files converted from the owner's Illustrator originals into Ink/White SVG and PNG sets plus favicons (section 2). Wix theme colors mapped to the new palette; gold `#BF9B30` confirmed (section 3). Poppins retired, Libre Baskerville kept (section 4). Package prices and the regional price toggle added (section 10a). Address confirmed as Framingham; Aryeo booking; GA4 `G-N1LMWRQWHC`; Google, Bing and Pinterest verification tags; 5.0★ / 30 Google reviews (section 12).
- **v1.0** (2026-12-13): First version, based on the site audit. Gold limited to one primary action per screen with ink text (white on gold failed contrast at 2.64:1). Type reduced from 4 families and 17 sizes to Libre Baskerville + Inter on a locked scale. Button text raised from 10px to 16px. Radius standardized to 2px/4px. Newsletter popup removed. Packages rebuilt as a priced comparison component. URL list and region page template added.

---

*Version 1.38 — Strict + Living Document. Use with every AI session.*
