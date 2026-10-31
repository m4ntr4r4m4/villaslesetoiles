# Villas Les Étoiles

Rebuild of [villaslesetoiles.com](https://villaslesetoiles.com) — a trilingual
(FR/EN/ES) site presenting one owner's private rental properties in Marrakech,
Megève and Bali — on Next.js 16 (App Router, React 19, Tailwind v4). Every route
is statically prerendered; there is no backend.

## Running it

```bash
npm install
npm run dev            # http://localhost:3010/fr
npm run build && npm start
npm run serve          # production build on :3111, verifies it serves THIS build
```

## How the properties are organised

| Destination | Grouping | Pages |
|---|---|---|
| Marrakech | Domaine Étoile des Sables (estate, ~2 ha) | estate page + Perle, Casa, Cocon des Sables |
| Marrakech | Villa Inaïa (independent, near Amelkis golf) | its own page |
| Megève | Chalet Étoile des Neiges | its own page |
| Bali | Villas Hatari and Tarita (adjoining) | one page each, cross-linked |

Each destination has its own contact (`CONTACTS` in `src/content/site.ts`); every
property's WhatsApp/e-mail buttons and the contact form route to the team of its
destination. **The three contacts are provisional** until the owner sends the
final numbers — they are flagged on the validation page.

## Routes

Locale is the first path segment. There is no middleware — `/` redirects to `/fr`.

| | French | English | Spanish |
|---|---|---|---|
| Home | `/fr` | `/en` | `/es` |
| Estate / property | `/fr/<slug>` | `/en/<slug>` | `/es/<slug>` |
| Reviews | `/fr/avis` | `/en/reviews` | `/es/opiniones` |
| Contact | `/fr/contact` | `/en/contact` | `/es/contact` |
| Text validation sheet | `/fr/validation` (noindex, unlinked) | | |

Slugs are shared across locales. Legacy Squarespace URLs and the previous
`villa-etoile-des-sables-marrakech` page 308-redirect to their new equivalents —
see `LEGACY` / `RENAMED` in `next.config.ts`.

`src/app/[locale]/layout.tsx` is the root layout (there is deliberately no
`src/app/layout.tsx`), which is what lets `<html lang>` follow the locale.

## Content

All copy lives in typed data files — no CMS, no markdown:

- `src/content/site.ts` — locales, owner line, one contact per destination
- `src/content/properties.ts` — destinations, the estate, and every property:
  description, capacity, amenities, included services, extras, rental terms,
  bedrooms (with their photo numbers), map position, and a `pending` list of
  information still to be supplied
- `src/content/reviews.ts` — guest testimonials, kept in their original language
- `src/content/dictionary.ts` — UI strings

Each translatable string is an `{ fr, en, es }` object, so a missing translation
is a type error rather than a silent fallback. Empty lists (e.g. services not
yet confirmed) simply hide their section — nothing is invented to fill a gap.

`/fr/validation` renders every text side by side in the three languages, the
outstanding `pending` items, the contact status and each gallery in its
published order: it is the document the owner proofreads before launch.

## Adding things later

| To add | Do this |
|---|---|
| Photos, or reorder them | edit `scripts/photo-selection.mjs`, run `npm run assets:photos`; fix any `hero` / `bedrooms` numbers in `properties.ts` |
| A different hero photo | change `hero` in `properties.ts` and `HEROES` in `scripts/hero-assets.mjs`, run `npm run assets:heroes` |
| A presentation video | put the file in `public/videos/` and add `videos: [{ src, poster, title }]` to the property |
| Floor plans | put the PDF/image in `public/plans/` and add `plans: [{ src, title }]` |
| A guest review | append to `REVIEWS` with the property slug |
| A new property | add an entry to `PROPERTIES` (and its photos to the selection) — routes, menus, sitemap, contact form and footer pick it up automatically |
| Final WhatsApp numbers | edit `CONTACTS` in `site.ts` and set `provisional: false` |

## Photography pipeline

Originals are processed once, offline, into committed assets:

```bash
PHOTOS_SRC=/path/to/deliveries npm run assets:photos  # -> public/photos + photos.generated.ts
npm run assets:heroes                                 # -> public/hero  + heroes.generated.ts
npm run assets:brand                                  # -> icons + opengraph.jpg
```

`scripts/photo-selection.mjs` lists, per property, which delivered files are used
and in which order (paths relative to `PHOTOS_SRC`, one folder per WeTransfer
delivery). The script writes width, height and a 16px inline blur seed for every
image, so galleries reserve their exact space and never shift.

Hero images are the exception to `next/image`. A landscape photo cover-cropped
into a portrait phone viewport needs roughly twice the viewport width to fill it,
which a single `sizes="100vw"` cannot express — so `assets:heroes` pre-renders a
9:16 crop for phones and a 16:9 crop above 768px, in AVIF and WebP, and
`src/components/Hero.tsx` art-directs between them with `<picture>` plus a
matching `<link rel="preload" fetchpriority="high">`. The home page triptych
(`Triptych.tsx`) uses the same crops the other way round: portrait panels side by
side on wide screens, landscape bands stacked on phones.

## Measured results

Lighthouse against `npm start`, warmed image cache (measured on the previous
four-property build; re-run before launch):

| | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home (mobile) | 99 | 100 | 100 | 100 | 2.3 s | 0 | 30 ms |
| Property, 46 photos (mobile) | 99 | 100 | 100 | 100 | 2.3 s | 0 | 40 ms |
| Reviews (mobile) | 100 | 100 | 100 | 100 | 1.7 s | 0 | 30 ms |
| Home (desktop) | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |

Core Web Vitals pass with room to spare: CLS is 0 everywhere (every image has
explicit dimensions), and TBT stays under ~60 ms.

Mobile performance fluctuates 96–100 between runs on a shared machine. The
remaining LCP cost is bandwidth contention under Lighthouse's simulated 4G —
roughly 150 KB of it is the Next.js framework bundle, which is the floor for a
Next app.

Notes on how it got there:
- Only two client components ship (`Header`, `Gallery`; plus `EnquiryForm` on
  `/contact`). Everything else is a server component.
- One webfont. Cormorant Garamond weight 300 carries the display type; body text
  uses the platform UI stack, which removed a render-blocking request competing
  with the hero.
- Entrance animations are CSS scroll-driven (`animation-timeline: view()`), so
  they cost no JavaScript. They are cancelled under `prefers-reduced-motion` and
  fall back to plain visible content where unsupported — content is never
  hidden behind an animation that might not run.
- `browserslist` targets 2022+ browsers, which drops Next's legacy polyfill chunk.

## Local deployment

Deployed as a `output: "standalone"` bundle behind a systemd **user** service — no
sudo, no reverse proxy, starts at boot (user lingering is enabled).

```bash
npm run deploy:local      # build -> assemble -> atomic swap -> restart service
npm run service:status
npm run service:logs
npm run service:restart
```

| | |
|---|---|
| Local | http://localhost:3010/fr |
| LAN (phones on the same wifi) | http://192.168.1.53:3010/fr |
| Bundle | `~/villaslesetoiles-deploy` (133 MB, self-contained) |
| Unit | `~/.config/systemd/user/villaslesetoiles.service` |

`deploy-local.sh` stages the new bundle beside the live one and swaps it in only
once it is complete, so a failed build never leaves a half-written deployment.
It binds `0.0.0.0:3010`, which is what makes the LAN URL work — handy for checking
the responsive layout on a real phone rather than an emulator.

To remove the deployment entirely:

```bash
systemctl --user disable --now villaslesetoiles.service
rm ~/.config/systemd/user/villaslesetoiles.service ~/villaslesetoiles-deploy -rf
systemctl --user daemon-reload
```

## Cloudflare

The site runs on Cloudflare Workers (free plan) through
[OpenNext](https://opennext.js.org/cloudflare). Config: `wrangler.jsonc`,
`open-next.config.ts`, and `public/_headers` for the static files.

```bash
npx wrangler login     # once, opens the browser
npm run cf:preview     # build, then serve locally in the Workers runtime
npm run cf:deploy      # build and publish to <name>.workers.dev
```

- Every page is prerendered; `cf:deploy` uploads the prerendered HTML as static
  assets, so no R2 bucket or KV namespace is needed and pages fit the free
  plan's 10 ms CPU limit. Use `cf:preview` / `cf:deploy` rather than plain
  `wrangler dev` / `wrangler deploy`, which skip that step.
- `next/image` resizing uses the Cloudflare Images binding (`IMAGES`): 5,000
  unique transformations a month on the free plan. Removing the binding from
  `wrangler.jsonc` serves the original 2048 px photos instead.
- To use villaslesetoiles.com, add the domain to Cloudflare, then add it under
  the Worker's *Settings → Domains & Routes*.

## Deploying elsewhere

The build is fully static apart from `next/image` optimisation, so `next start`
on any Node host works. On Vercel it needs no configuration. For a static export,
the image loader would need replacing — the pre-generated hero assets already
bypass it.

`public/photos` (~90 MB) and `public/hero` are committed build inputs. If
that is unwanted in git, move them to object storage and point the generated
manifests at the new base URL.
