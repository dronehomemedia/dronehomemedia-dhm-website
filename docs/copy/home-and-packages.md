# DHM website copy deck: Home and Packages

Dec 13, 2026 · @Lothar

## How to use this deck

This is the final text for the Home and Packages pages. Claude Code builds from it word for word. Sections follow the page blueprints in guidelines v1.3, section 8a, and the layout whiteboard.

- **Labels** in brackets name the pattern and option, for example \[Hero A\]. They are not shown on the site.
- **EYEBROW** lines are the small uppercase labels above headings. They are the only uppercase text.
- **H1 / H2 / H3** mark the heading level. One H1 per page.
- **Buttons** are written exactly as they should appear.
- **\[TODO: ...\]** marks content still missing. The site shows the marker until it is filled. Never replace it with invented text.
- **Voice:** confident and quiet, short sentences, agent language, specifics over adjectives. No exclamation marks, no "stunning", no "Learn More".

When approved, export as Markdown and save it in the project as `docs/copy/home-and-packages.md`.

## Home page (/)

The homepage leads with the work, proves it with numbers, then makes booking a package the easy next step.

### 1. Hero \[Hero A\]

- **Image:** \[TODO: hero photo or 10–20 second clip of a luxury listing\]
- **EYEBROW:** Listings, elevated.
- **H1:** Real estate photography and video for New England's finest listings.
- **Lead:** Photos, drone, floor plans and a property website by the next business day. Video in three to five. Shot by a full-time team with 20,000+ projects since 2015.
- **Buttons:** Book a shoot (gold) · Compare packages

### 2. Proof strip \[Proof A, dark\]

| Number | Label |
| --- | --- |
| 20,000+ | projects completed |
| Since 2015 | 11 years in business |
| 30+ | team members \[TODO: confirm 30+ or 25 full-time\] |
| 5.0 | 30 Google reviews |

- **EYEBROW:** As featured in
- **Logos:** NBC Boston · CBS News Boston · The Boston Globe · Boston Herald · Mansion Global · Boston Magazine · Boston.com · New York Post

### 3. Recent work \[Work A\]

- **EYEBROW:** Recent work
- **H2:** Listings we've shot lately
- **Captions:** \[TODO: property type · town\] for each of the three images
- **Link:** View the portfolio

### 4. Packages \[Packages A\]

- **EYEBROW:** Packages
- **H2:** Three packages, priced up front.
- **Intro:** Every package includes up to 42 edited photos, up to 10 drone photos, floor plans and a property website, delivered the next business day. Choose the video that fits the listing.
- **Region toggle:** Eastern MA, RI and NH · Connecticut and Western MA

|  | Starter | Essentials | Signature |
| --- | --- | --- | --- |
| Marker |  | Most booked |  |
| Best for | Listings that need the essentials | Everyday listings that need video | Statement listings and your personal brand |
| Price | \[TODO\] | $799 | $1,149 ($999 CT and Western MA) |
| Savings line | Save $151 vs. booking separately \[TODO: confirm\] | Save $151 vs. booking separately | Save $251 vs. booking separately |
| Includes | Up to 42 photos · up to 10 drone photos · floor plans · branded and unbranded property website | Everything in Starter, plus a 45–90 second walkthrough video | Everything in Starter, plus the 1–2 minute cinematic Platinum Video and two vertical social reels |
| Delivery | Next business day | Photos next business day · video in 3–5 business days | Photos next business day · video and reels in 3–5 business days |
| Button | Book Starter | Book Essentials (gold) | Book Signature |

- **Below the cards:** Compare every feature (links to /packages)

### 5. Photography \[Split A\]

- **EYEBROW:** Photography
- **H2:** True-to-life photos, the next business day.
- **Body:** Interiors, exteriors and aerials, edited for accurate color and ready for the MLS by morning. Add twilight photos for listings that shine after dark.
- **Link:** See photography

### 6. Video \[Split A, photo on the right\]

- **EYEBROW:** Video
- **H2:** Video that sells the listing, and the agent.
- **Body:** From a 45–90 second walkthrough to the cinematic Platinum Video, with drone footage and you on camera or in voice-over. Signature adds two vertical reels for social.
- **Link:** See video production
- **More services row:** Drone · Floor plans · Matterport 3D tours · Virtual staging · Social media management

### 7. Review \[Reviews A\]

- **EYEBROW:** 5.0 on Google · 30 reviews
- **Quote (H3 style):** \[TODO: one featured Google review, in the agent's words\]
- **Attribution:** \[TODO: agent name · brokerage\]
- **Link:** Read all reviews on Google

### 8. How it works

- **EYEBROW:** How it works
- **H2:** Booked in minutes. Delivered by morning.

1. **Book online.** Pick a package and a time in the booking portal.
2. **We shoot.** A DHM photographer captures the property, inside, outside and from the air.
3. **Download from your portal.** Photos, floor plans and the property website arrive the next business day. Video follows in three to five.

### 9. Service areas

- **EYEBROW:** Service areas
- **H2:** Across New England.
- **Body:** All of Massachusetts, Rhode Island and Connecticut, plus southern New Hampshire and Vermont.
- **Links:** Greater Boston · Worcester County · Western Massachusetts · Cape Cod and the Islands · Rhode Island · Connecticut

### 10. Client portal and app \[Split B\]

- **EYEBROW:** Client portal and app
- **H2:** Every listing in one place.
- **Body:** Download your media, see past and upcoming shoots, and order new services from the portal or the DHM app for iPhone.
- **Links:** Log in to the portal · Get the iPhone app

### 11. Closing call to action \[Close A, dark\]

- **EYEBROW:** Ready when your listing is
- **H2:** Book your next shoot.
- **Buttons:** Book a shoot (gold) · Call 617-410-6689

## Packages page (/packages)

The Packages page answers price, contents and delivery on one screen, then catches agents who aren't ready to book with a short request form.

### 1. Hero \[Hero B\]

- **EYEBROW:** Packages
- **H1:** Real estate photography packages, priced up front.
- **Lead:** Three packages for every kind of listing. Photos, drone, floor plans and a property website by the next business day, with video in three to five.
- **Buttons:** Book a shoot (gold) · Compare features (jumps to section 3)
- **Image:** \[TODO: wide exterior or aerial of a luxury listing\]

### 2. Package cards \[Packages A + region toggle\]

Same cards, prices and buttons as Home section 4, rendered from `data/packages.json`.

- **Toggle label:** Pricing for
- **Toggle options:** Eastern MA, RI and NH · Connecticut and Western MA
- **Note under the toggle:** Prices change with the region of the property.

### 3. Compare every feature \[Packages B table\]

- **H2:** Compare every feature

| Feature | Starter | Essentials | Signature |
| --- | --- | --- | --- |
| Edited interior and exterior photos | Up to 42 | Up to 42 | Up to 42 |
| Edited drone photos | Up to 10 | Up to 10 | Up to 10 |
| Detailed floor plans | Included | Included | Included |
| Branded and unbranded property website | Included | Included | Included |
| Walkthrough video, about 45–90 seconds | — | Included | — |
| Platinum Video, cinematic, about 1–2 minutes, with drone footage | — | — | Included |
| Agent on camera or voice-over | — | — | Optional |
| Vertical social media reels | — | — | 2 |
| Photos, floor plans and website | Next business day | Next business day | Next business day |
| Video and reels | — | 3–5 business days | 3–5 business days |

- **Buttons under the table:** Book Starter · Book Essentials (gold) · Book Signature

### 4. Add-ons

- **H2:** Add to any package

| Add-on | One line | Price |
| --- | --- | --- |
| Twilight photography | The listing at dusk, lit from inside. | \[TODO\] |
| Virtual staging | Empty or dated rooms, digitally furnished. | \[TODO\] |
| Matterport 3D tour | A walk-through for buyers who can't visit in person. | \[TODO\] |

### 5. Reviews \[Reviews B\]

- **EYEBROW:** 5.0 on Google · 30 reviews
- **H2:** What agents say
- **Cards:** \[TODO: three short Google reviews, each with agent name and brokerage\]
- **Link:** Read all reviews on Google

### 6. Pricing questions

- **H2:** Pricing questions
- **What's the difference between Essentials and Signature?** Both include the same photos, drone, floor plans and property website. Essentials adds a 45–90 second walkthrough video. Signature adds the 1–2 minute cinematic Platinum Video, with an optional agent segment or voice-over, and two vertical reels for social.
- **When will I get my media?** Photos, floor plans and the property website arrive the next business day. Video and reels arrive in 3–5 business days.
- **Why does price change by region?** Listings in Connecticut and Western Massachusetts have their own rate. Use the toggle above the packages to see it.
- **Does price depend on the size of the home?** \[TODO: answer\]
- **What happens if it rains on shoot day?** \[TODO: answer\]

### 7. Request form \[Close B\]

- **EYEBROW:** Not ready to book?
- **H2:** Tell us about the listing.
- **Body:** Send the details and we'll reply with the right package and an open date.
- **Fields:** Name\* · Email\* · Phone\* · Brokerage · Property address or town\* · Service interest (Listing media package, Video, Drone, Matterport, Virtual staging, Brand marketing, Other) · Target shoot date · Message
- **Button:** Send my request (gold)
- **Success message:** Thanks. We've got your request and will reply \[TODO: response time, e.g. within one business day\].
- **Error message (per field):** Enter your \[field name\] so we can reply.

## Shared copy and page metadata

The header, mobile bar and footer read the same on every page; titles and descriptions are unique to each page.

### Header

- **Logo alt text:** Drone Home Media
- **Navigation:**
  - Listing media: Photography · Video · Drone · Floor plans · Matterport · Virtual staging
  - Packages
  - Portfolio
  - Brand marketing: Social media management · Content production · Digital brand audits
  - About: Our team · Service areas · FAQs · Blog · Contact
- **Right side:** Log in (text link) · Book a shoot (button)
- **Mobile menu button label:** Menu (screen-reader label: Open menu / Close menu)
- **Skip link:** Skip to main content

### Mobile booking bar

- **Buttons:** Book a shoot (gold) · Call

### Footer

- **Line under the logo:** Real estate photography, video and marketing across New England.
- **Contact:** 32 John H. Finley III Way, Framingham, MA 01701 · 617-410-6689 · dronehomemedia@gmail.com
- **Hours:** \[TODO: weekly hours\]
- **Columns:** Services (Photography, Video, Drone, Floor plans, Matterport, Virtual staging, Packages) · Company (About, Our team, Service areas, FAQs, Blog, Contact) · Clients (Log in, Client portal, iPhone app, Home prep guide, Working with DHM)
- **Newsletter heading:** Listing tips and DHM news
- **Newsletter field label and button:** Email · Subscribe
- **Newsletter success:** You're on the list.
- **Bottom line:** © 2026 Drone Home Media · Terms and conditions · Accessibility statement

### Page titles and meta descriptions

| Page | Title (under 60 characters) | Meta description (under 155 characters) |
| --- | --- | --- |
| Home | Real Estate Photography and Video \| Drone Home Media | Listing photos, drone, floor plans and video for New England agents. Photos by the next business day. 20,000+ projects since 2015. |
| Packages | Real Estate Media Packages and Pricing \| Drone Home Media | Compare Starter, Essentials and Signature: photos, drone, floor plans, property website and video. Regional pricing. Book online. |

### Image alt text pattern

Describe the property and place, never the service: "Twilight exterior of a shingle-style home in \[town\]", not "Professional real estate photography". \[TODO: property type and town for each supplied photo\]

## Open items

Eleven gaps remain; the pages can be built now and show a TODO marker until each is filled.

- [ ] Starter price, and the Starter and Essentials prices for Connecticut and Western MA
- [ ] Starter and Essentials both show "Save $151" on the current site: confirm Starter's savings figure
- [ ] Add-on prices: twilight, virtual staging, Matterport
- [ ] Team size: 30+ or 25 full-time
- [ ] Tagline: approve "Listings, elevated."
- [ ] Four Google reviews to feature (one for Home, three for Packages), with agent name and brokerage
- [ ] Does price depend on home size?
- [ ] Bad-weather policy for shoot day
- [ ] Typical response time for the request form
- [ ] Weekly business hours
- [ ] Hero image or clip, and property type and town for each featured photo

## Sources

- Package contents, delivery times, stats and services: [dronehomemedia.com](https://www.dronehomemedia.com/), read 13 December 2026
- Prices: owner's Aryeo product list (screenshot), 13 December 2026
- Google rating and review count: Drone Home Media Business Profile, 13 December 2026
