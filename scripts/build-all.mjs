#!/usr/bin/env node
/* Drone Home Media — builds the whole site, in order: styles, resource guides, then shared header/footer/photos. */
await import("./build-css.mjs");
await import("./build-guides.mjs");
await import("./build.mjs");
