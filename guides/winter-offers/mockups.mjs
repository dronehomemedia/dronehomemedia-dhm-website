/* What a session looks like in use: one agent's photos (two outfits, two settings) on Instagram, a website, in print and in an email.
   DHM's own brand photos, with "Your name" in place of any real name. Pictures only: each has one description for screen readers */
import { PLAY } from "../../design/components.mjs";

const pic = (id, at = "50% 50%") => `<img src="/assets/photos/portfolio/${id}-640.webp" alt="" loading="lazy" decoding="async" style="object-position:${at}">`;
const tile = (img, text = "", cls = "") => `<span class="mock-ig__tile ${cls}">${img}${text ? `<b>${text}</b>` : ""}${cls.includes("reel") ? `<i>${PLAY}</i>` : ""}</span>`;
const frame = (cls, label, html) => `<div class="mock ${cls}" role="img" aria-label="${label}">${html}</div>`;

export const mockups = {
  instagram: frame("mock-ig", "Example Instagram profile that mixes lifestyle photos, video series covers and listings", `
          <div class="mock-ig__head"><span class="mock__face">${pic("lifestyle-studio-headshot", "50% 15%")}</span><div><strong>Your name</strong><span>Real estate agent · Your town</span></div></div>
          <div class="mock-ig__grid">
            ${tile(pic("lifestyle-loft-shirt", "50% 25%"), "Hi, I’m [your name]")}
            ${tile(pic("colonial-twilight"))}
            ${tile(pic("lifestyle-studio-suit", "50% 15%"), "On the Market, episode 1", "is-reel")}
            ${tile(pic("staged-living-room"))}
            ${tile(pic("lifestyle-studio-headshot", "50% 20%"), "3 things to do before you list")}
            ${tile(pic("pool-estate-aerial"))}
          </div>`),
  website: frame("mock-web", "Example agent website with a lifestyle photo beside the headline", `
          <div class="mock-web__bar"><i></i><i></i><i></i><span>yourname.com</span></div>
          <div class="mock-web__page"><div><small>Your name</small><strong>Your local guide to buying and selling in [your town]</strong><em>Work with me</em></div><span>${pic("lifestyle-loft-shirt", "50% 20%")}</span></div>`),
  print: frame("mock-print", "Example postcard with a lifestyle photo, a headline and the agent’s contact details", `
          <span>${pic("lifestyle-studio-suit", "50% 14%")}</span><div><strong>Thinking about selling this spring?</strong><p>Let’s talk about what your home is worth.</p><small><b>Your name</b> · Your brokerage<br>Your phone · yourname.com</small></div>`),
  email: frame("mock-mail", "Example email with a portrait in the signature", `
          <p>Hi Sam,</p><p>It was great to meet you at the open house. Here are the two homes we talked about.</p><p>Talk soon,</p>
          <div class="mock-mail__sign"><span class="mock__face">${pic("lifestyle-studio-headshot", "50% 15%")}</span><div><strong>Your name</strong><span>Your brokerage · Your phone</span><u>Watch my latest episode</u></div></div>`),
};
