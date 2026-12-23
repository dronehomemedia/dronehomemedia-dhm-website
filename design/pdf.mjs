/* The building blocks for the guide PDFs. How they look is set in design/styles/pdf.css. */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { root, esc } from "./components.mjs";

export const photo = (p) => `data:image/webp;base64,${readFileSync(join(root, p)).toString("base64")}`;
export const list = (a) => `<ul class="ticks">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
export const steps = (a) => `<ol class="steps">${a.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>`;
export const cell = (v) => v === null ? "<td>—</td>" : v === true ? "<td>Included</td>" : `<td>${esc(v)}</td>`;
export const table = (cols, rows) => `<table><thead><tr><th scope="col">What you get</th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(([h, ...v]) => `<tr><th scope="row">${esc(h)}</th>${v.map(cell).join("")}</tr>`).join("")}</tbody></table>`;
export const prices = (rows) => `<ul class="prices">${rows.map(([t, d, p]) => `<li><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><strong>${esc(p)}</strong></li>`).join("")}</ul>`;
