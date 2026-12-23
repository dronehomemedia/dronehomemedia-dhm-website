# Design: every UI/UX rule and style

One change here applies to every guide, and to the rest of the site.

| To change | Edit | 
|---|---|
| Fonts, colors, text sizes, button size, corners, spacing | `styles/01-tokens.css` (the control panel) |
| How buttons look and behave | `styles/04-buttons.css` |
| Fields, header and footer, cards, portfolio | the matching file in `styles/` |
| Section headers, section menu, guide layouts | `styles/10-guides.css` |
| The blocks guides are built from (hero, menu, sections, FAQs, price lists) | `components.mjs` |
| PDF layout | `styles/pdf.css` and `pdf.mjs` (fonts and colors still come from the tokens) |
| The written rules | `guidelines.md` |

Then run:

```bash
node scripts/build-all.mjs
```

and, if the change affects the PDFs:

```bash
NODE_PATH=$(npm root -g) node scripts/build-pdfs.mjs
```

`css/site.css` is made from `styles/` in number order. Never edit it by hand.

**Changing a font:** put the WOFF2 files in `/fonts/`, then update the `@font-face` blocks and `--font-serif` or `--font-sans` in `01-tokens.css`. The preload tags, the PDFs and the home prep logo tool follow.
