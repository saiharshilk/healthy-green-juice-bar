# Healthy Green Juice Bar

Single-page marketing site for Healthy Green Juice Bar, 30 John St, Financial District, NYC.
Concept: "The Remedy Counter on John Street": apothecary labels, prescription-slip reviews, and a fruit market ticker where every arrow points up.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion. Fully static, no backend.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Edit the content

Everything a customer reads lives in **`src/content/site.ts`**. You shouldn't need to open a component.

| What | Where in `site.ts` |
| --- | --- |
| Phone, address, rating | `phone`, `address`, `rating` |
| Opening hours (drives the live Open/Closed badge, New York time) | `hours` — **TODO confirm with owner** |
| Order / maps / delivery links | `links.orderOnlineUrl`, `links.deliveryUrls[]` |
| Menu items, ingredients, sizes, prices | `menu.items` |
| Show or hide prices | `showPrices` (default `false`) |
| Ticker words | `ticker` |
| Hero copy, stickers | `hero`, `stickers` |
| Popular picks | `popularPicks.items` |
| Google reviews (quote exactly, never edit) | `reviews.items` |
| Footer credit | `footer.credit` |
| Live domain for SEO/OG | `url` |

Notes:

- **Prices** come from an old third-party menu and are marked `// TODO confirm`. They stay hidden until you set `showPrices: true`. When hidden, sizes still show and no empty price placeholders appear.
- **Order button**: while `orderOnlineUrl` is empty, every "Order" button dials the shop. Add a URL and they all switch to it.
- **Delivery links** with an empty `url` are hidden.
- **Hours**: Google lists an 8 AM open and one source shows Mon–Tue 8 AM–6 PM. All seven days are currently set to 8 AM–6 PM as a placeholder. Confirm before launch.
- **Ingredients**: items with unknown ingredients (Mighty Mango, Mean Green Shake, Nutella Bowl) have an empty list on purpose. Don't guess.
- **No health claims.** Copy describes taste and ingredients only. Keep it that way when editing.

## Photos (image slots)

The site looks finished with zero photos: every slot has an illustrated SVG fallback.
To use a real photo, drop a JPG with the exact filename into `public/images/` and rebuild. The build checks which files exist, so missing photos never cause 404s.

| Filename | Ratio (w:h) | Used in |
| --- | --- | --- |
| `hero-bottle.jpg` | 4:5 (displayed ~4:7, cropped center) | Hero, main bottle |
| `hero-bowl.jpg` | 1:1 (displayed ~26:19) | Hero, açaí bowl |
| `pick-almond-bliss.jpg` | 4:5 | Popular picks |
| `pick-mean-green.jpg` | 4:5 | Popular picks |
| `pick-pink-colada.jpg` | 4:5 | Popular picks |
| `pick-nutella-bowl.jpg` | 4:5 | Popular picks |
| `storefront.jpg` | 3:2 | Find Us (only shown when the file exists) |

Use photos you own or have permission for (not Google Maps photos). Around 1600px on the long edge is plenty; `next/image` handles resizing and AVIF/WebP.

## Live on GitHub Pages

Every push to `main` rebuilds and publishes the site with `.github/workflows/pages.yml`:
https://saiharshilk.github.io/healthy-green-juice-bar/

The workflow sets `GITHUB_PAGES=true`, so Next builds a static export (`out/`) under the repo sub-path, with unoptimized images. Local dev and Vercel ignore that and build normally. To try the Pages build locally:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/healthy-green-juice-bar npm run build
```

The social share image is a static file, `src/app/opengraph-image.png`. Replace it to change the preview.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo. No settings needed; it detects Next.js.
3. Set `url` in `site.ts` to the final domain so canonical and Open Graph links are right.

Or from the terminal:

```bash
npx vercel
```

## What's included

- Sticky top bar: live open/closed badge, tap-to-call, directions, Order. Nav row tucks away while scrolling down; full-screen menu on phones.
- Market-style fruit ticker (pauses on hover), hero bottle + bowl composition with drifting produce, popular picks with label-peel hover, numbered Remedy labels, tabbed menu with layout animation, 3-step strip, prescription-slip reviews, Find Us with lazy Google Map and today's hours highlighted.
- All motion is under ~600ms and switches off with `prefers-reduced-motion`.
- SEO: title, description, Open Graph image (`src/app/opengraph-image.tsx`), LocalBusiness/FoodEstablishment JSON-LD with address, phone, geo, hours, `priceRange: "$"` and `paymentAccepted`. `robots.txt` and `sitemap.xml` are generated.
- Lighthouse (mobile, local production build): Performance 94–95, Accessibility 100, Best Practices 100, SEO 100.
