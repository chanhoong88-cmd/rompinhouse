# Rompin House

A static marketing site for Rompin House, a hosted 1930s colonial bungalow at Fraser's Hill, Pahang. It is part of Accel Group's Accel Collections.

The site is plain Astro: HTML, CSS, and optimised photographs. There is no server and no database. Build it, then host the `dist` folder for free on Cloudflare Pages, Netlify, or Vercel.

Target domain: **rompinhouse.my**

## Edit the words

All visitor-facing copy is in `src/content/`.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, tagline, capacity, ensuite wording, WhatsApp number, links, GA4 id |
| `seo.ts` | Page titles and meta descriptions (keep each description under 160 characters) |
| `home.ts`, `house.ts`, `kitchen.ts`, `experiences.ts`, `retreats.ts`, `plan.ts`, `book.ts`, `faq.ts` | Page wording |
| `gallery.ts` | Photograph list, captions, and empty frames |

`site.ts` also holds a `unconfirmed` object. Those fields are **not shown** on the site. Do not render them until a value is confirmed and moved into `facts`.

## Add a photograph

1. Save a real JPEG of Rompin House in `src/assets/photos/`. Do not use stock or generated images of the property.
2. Add the filename, without the extension, to the list in `scripts/optimize-photos.mjs`.
3. Add an entry to `gallery` in `src/content/gallery.ts`. The build makes two WebP files, about 800 and 1600 pixels wide. No AVIF.
4. Delete the matching `awaiting` frame once the real photo is in.

Empty frames are intentional. They mark bedrooms, the garden, and tea harvesting until those photographs arrive.

## Run it locally

Node 22 is required.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4321

```bash
npm run build
npm run preview
```

`npm run build` writes `dist/`, regenerates `public/og.jpg` from the dusk photograph, and checks that unconfirmed facts have not leaked into the pages.

## Deploy for free

Cloudflare Pages is the simplest lasting host, especially if you point the domain at the same time. Netlify and Vercel work the same way. All three serve the static `dist` folder.

### Cloudflare Pages

1. Create a free Cloudflare account.
2. Go to **Workers & Pages → Create → Pages**.
3. Either connect the git repository, or upload the built site:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
   - Direct upload: run `npm run build` locally and upload the `dist` folder. Or, after `npx wrangler login`, run `npx wrangler pages deploy dist --project-name rompin-house`.
4. In the project, open **Custom domains** and add `rompinhouse.my`. Also add `www.rompinhouse.my` and redirect it to the apex.
5. Cloudflare shows the DNS records to create. Use those. They are the source of truth, and they can change, so this README does not hard-code IP addresses.
   - If the domain's DNS is on Cloudflare (set the nameservers at the registrar to the ones Cloudflare gives you), attaching the domain is a button.
   - If DNS stays at the registrar, add the CNAME or A records Cloudflare lists for the apex and for `www`.

### Netlify

1. Create a free Netlify account.
2. **Add new site → Import from Git**, or for a one-off preview drag the `dist` folder onto [https://app.netlify.com/drop](https://app.netlify.com/drop).
3. Build command: `npm run build`. Publish directory: `dist`. Node 22 is set in `netlify.toml`.
4. **Domain management → Add a domain →** `rompinhouse.my`. Create the DNS records Netlify shows you, and redirect `www` to the apex.

### Vercel

1. Create a free Vercel account and import the project. Framework preset: Astro.
2. Vercel detects the static build. `vercel.json` adds security headers.
3. **Settings → Domains →** add `rompinhouse.my` and follow the DNS instructions Vercel shows. Redirect `www` to the apex.

HTTPS is included on all three. Wait until the certificate says it is active before sharing the domain.

## A public preview before the domain is ready

This project does not ship with a live URL, because that needs a hosting account.

The fastest preview, with no git connection: run `npm run build`, then drag the `dist` folder onto [https://app.netlify.com/drop](https://app.netlify.com/drop). Netlify gives you a public `*.netlify.app` address in about a minute. You can replace that later with `rompinhouse.my`.

## Analytics

Tracking is off. To turn on GA4, paste the measurement ID into `ga4MeasurementId` in `src/content/site.ts` (it looks like `G-XXXXXXXX`) and rebuild. An empty string adds no script.

## Confirmed, and already on the site

- Whole-house booking. Prices are not shown on the site; guests enquire on WhatsApp.
- Sleeps 8 as standard, up to 11 with extra beds.
- Main house: Bedroom 1 has 1 king, Bedroom 2 has 2 singles, Bedroom 3 has 2 singles. Each can take 1 extra single bed.
- Two rooms outside the house, connected. Each has 1 single bed.
- Every room has an ensuite bathroom, including all 3 bedrooms in the main house. All 5 rooms are ensuite.
- English garden, Garden Kitchen, tea harvesting, and slow time in the house.
- Retreats and workshops are welcome, along with families and couples.
- WhatsApp 019-320 2093, Accel availability, Instagram `@rompinhouse_accel`, and the Accel Collections listing.

## Still to confirm

These are stored in `unconfirmed` inside `src/content/site.ts` and are hidden from visitors:

- Altitude. An older listing and a concept note disagree, so neither figure is published.
- Street address and map pin.
- Check-in and check-out times.
- What the nightly rate includes, including meals.
- Halal status.
- A GA4 measurement ID.

Photographs still to add: bedrooms, the English garden, tea harvesting, and English teapots. Drop the files in `src/assets/photos/` and list them in `src/content/gallery.ts`.
