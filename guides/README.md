# Guides: one folder each

| File | What it holds |
|---|---|
| `content.json` | Words, prices, page title and description. Most edits happen here |
| `page.mjs` | The web page: a list of sections, built from the blocks in `design/components.mjs` |
| `pdf.mjs` | The PDF version |

`hub/` is the /resources page. Its `content.json` decides which guides are shown, in which group and in what order.

## Add a guide
1. Copy the folder of the closest existing guide and rename it. The folder name becomes the address: `/resources/<folder>`.
2. Edit `content.json`. The `guide` block sets the id (same as the folder), title, H1, description and photo.
3. In `page.mjs`, list the sections: `{ id, title, intro, body }`. The header, section menu, backgrounds and "Other guides" are added for you.
4. Add the folder name to a group in `hub/content.json`.
5. Run `node scripts/build-all.mjs`, then the PDFs (see `design/README.md`).

## Rules the build checks
- No more than four labels in the section menu. Set `menu: false` to leave a section out.
- A shorter menu label must be part of the section's heading, so the two always match.

Styles never go in this folder. They live in `design/`.
