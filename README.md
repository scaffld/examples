# Scaffld website examples: URL-configurable templates

## Templates

| `?template=`  | For                                                          | Language   | Shape                                              |
| ------------- | ------------------------------------------------------------ | ---------- | -------------------------------------------------- |
| *(none)* or `property` | Property, architecture, real estate                 | English    | Cinematic one-page                                 |
| `restaurant`  | Restaurants, warung, cafes                                   | Indonesian | Starter: one page, WhatsApp, gallery, Google Maps  |
| `portfolio`   | Creatives, freelancers, studios                              | English    | One page: hero, filterable works, awards, about, partners, contact |
| `hotel`       | Hotels, villa rentals                                        | ID / EN switch | Multi-page showcase: villas, unit pages, contact (hash routes, e.g. `#/villas`) |
| `resto`       | Restaurants (editorial showcase)                             | Indonesian | One page: filterable menu, WhatsApp reservation form, gallery, map |
| `wedding`     | Digital wedding invitation studios                           | English    | One page: drawn invitation designs, packages, process, FAQ, WhatsApp inquiry |

```text
/?template=restaurant&business=Warung%20Contoh&service=Masakan%20Khas%20Jawa&location=Batu&phone=081200000000
/?template=portfolio&business=Alex%20Example&service=Art%20Director&email=hello%40example.com
```

Extra parameters for `restaurant`:

| Param      | Purpose                                                            | Default / behaviour                                         |
| ---------- | ------------------------------------------------------------------ | ----------------------------------------------------------- |
| `hours`    | Opening hours                                                      | A sample marked "(contoh)"                                  |
| `address`  | Street address                                                     | Falls back to `location`                                    |
| `map`      | Google Maps search text                                            | `address`, else business + location, else a placeholder     |
| `photos`   | Folder in `public/images/sets/` (lowercase, digits, hyphens)       | Labelled illustrations; also used for any missing file      |

Photo file names: `hero.jpg` (restaurant only) and `gallery-1.jpg` to `gallery-6.jpg`. The repo and the deployed site are what you push, so only commit photos you have permission to publish.

All menu items and FAQ answers are sample text. Confirm them with the owner before any real launch. The `restaurant` template shows a ribbon saying it is a sample and not the official site.

The `portfolio` template is all placeholder copy (projects, awards, about text, partners) in `src/templates/portfolio/content.js`. `business` sets the name, and `email` / `phone` / `location` fill the contact details. Its project rows reuse the photos in `public/images/`.

The `hotel`, `resto` and `wedding` showcases were adapted from three earlier client sites. All names, contact details, menus, villa data and photos were replaced: the business name, `location`, `phone`, `email`, `logo`, `accent`, `address`, `map` and (for `resto`) `hours` come from the URL; the villa catalogue, menu, prices and package details are sample content. `hotel` uses the photos in `public/images/` plus a few Unsplash photos, `resto` uses Unsplash photos labelled "Foto contoh", and `wedding` draws every image in code (no photos). See `docs/IMAGE-CREDITS.md`.

```text
/?template=hotel&business=Villa%20Contoh&location=Batu&phone=081200000000
/?template=resto&business=Dapur%20Contoh&service=Masakan%20Jawa&location=Batu&hours=Setiap%20hari%2C%2009.00%E2%80%9321.00
/?template=wedding&business=Lumi%20Invitations&location=Surabaya&phone=081200000000
```

**Add a template:** add its data to `src/templates/meta.js`, create `src/templates/<id>/index.jsx`, and register it in `src/templates/registry.js`.

The rest of this file describes the property template and shared setup.

A cinematic, editorial one-page website for premium property, architecture and real-estate businesses.
One deployment serves every prospect: the business name, service and contact details all come from the URL query string, so you never edit code per pitch.

Stack: React 19 + Vite (JavaScript), Tailwind v4 (reset only, styles in `src/index.css`), GSAP + ScrollTrigger, Lenis smooth scroll.

## Setup

```bash
npm install
bash scripts/download-images.sh   # only if public/images/ is empty or missing files
npm run dev                       # http://localhost:5173
npm run build && npm run preview  # production build at http://localhost:4173
npm run lint
```

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main` (or manually from the Actions tab).

1. In the repo on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions** (one-time).
2. Push to `main`. The site goes live at `https://<owner>.github.io/<repo>/`, e.g. `https://scaffld.github.io/examples/?business=Aruna%20Estates&service=Villa%20Sales`.

The workflow passes the repo path as `BASE_PATH`, and `vite.config.js` uses it as Vite's `base`, so assets and `public/images/` resolve under `/<repo>/`. To try that locally (in Git Bash, `MSYS_NO_PATHCONV=1` stops the path being rewritten):

```bash
MSYS_NO_PATHCONV=1 BASE_PATH=/examples/ npm run build
MSYS_NO_PATHCONV=1 BASE_PATH=/examples/ npm run preview   # http://localhost:4173/examples/
```

On Pages, a same-origin `logo` path must include the repo prefix, e.g. `logo=/examples/logos/client.svg`.

## Example prospect URLs

```text
/?business=Northstar%20Properties&service=Luxury%20Property%20Development
/?business=Aruna%20Estates&service=Villa%20Sales%20%26%20Property%20Management&location=Bali&phone=%2B62%20812%203456%207890&email=hello%40arunaestates.example&accent=%23b08d57
/?business=Forma%20Living&service=Architecture%20%26%20Interior%20Design&tagline=Spaces%20Made%20For%20Living
/?business=Harbour%20%26%20Stone&service=Residential%20Construction&location=Cape%20Town&cta=Start%20a%20Conversation&logo=https%3A%2F%2Fexample.com%2Flogo.svg
```

Encode values: a space is `%20`, `&` is `%26`, `#` is `%23`, `+` is `%2B`, `@` is `%40`.
In `npm run dev`, a **Templates (dev)** button in the bottom-left corner builds and copies these URLs for you. It is excluded from production builds.

## Parameters

| Param      | Purpose                              | Default / behaviour                                                                    |
| ---------- | ------------------------------------ | -------------------------------------------------------------------------------------- |
| `business` | Brand name (header, footer, title, meta, intro, contact copy) | `Northstar Properties`                                           |
| `service`  | Primary service (hero, services intro, enquiry types, meta)   | `Property Development & Advisory`                                |
| `tagline`  | Hero headline                        | Chosen from the service type (villa, design, management, investment, construction, sales) |
| `location` | Operating location                   | Omitted: location lines are hidden instead of showing a placeholder                     |
| `intro`    | About-section first paragraph        | Generated from business, service and location                                         |
| `phone`    | Phone / WhatsApp                     | Hidden if absent. Needs 7–15 digits; builds `tel:` and `wa.me` links; a leading 0 becomes 62 |
| `email`    | Contact email                        | Hidden if absent or invalid. Enables the `mailto:` form mode                             |
| `logo`     | Logo image                           | `https:` URL or same-origin path (`/logos/x.svg`); otherwise the text wordmark          |
| `accent`   | Accent hex (`%23b08d57` or `b08d57`) | Muted bronze `#8a6f4e`; invalid values ignored                                          |
| `cta`      | Header call-to-action label          | `Discuss a Project`                                                                     |
| `year`     | Copyright year                       | Current year; must be 4 digits                                                          |

All values are trimmed, length-capped and rendered as text only (no `innerHTML`).

## Where to edit things

- `src/config/siteConfig.js` parses the URL, validates values, applies defaults, and sets the title, meta and accent.
- `src/data/content.js` holds all section copy, the 3 demo projects and the 5 service stages (adapted per service).
- `src/data/images.js` maps image roles to files in `public/images/`, with crop positions.
- `src/index.css` holds the design tokens (colours, fonts, spacing) at the top.

## Contact form modes

The form chooses its mode automatically and never claims to have sent a message it didn't send:

1. **Endpoint:** set `VITE_FORM_ENDPOINT=https://…` at build time to POST JSON (works with Formspree, Basin, your own API).
2. **Email:** without an endpoint but with `?email=`, a valid submission opens the visitor's email app with a pre-filled message.
3. **Demo:** with neither, the form is labelled "Demo form", validates input, and says nothing was sent.

## Images

The placeholder photos in `public/images/` come from Unsplash (see `docs/IMAGE-CREDITS.md`). Check the licence before commercial use and replace them with client-owned photography before launch. The hero photo shows a lit sign inside the house's glazing, so swap it for client work before a real launch.

## QA checklist

Verified on the production build (`npm run preview`):

- [x] **Build/lint:** `npm run build` and `npm run lint` pass with no errors, and there are no console errors or warnings at runtime.
- [x] **URL branding:** `business`/`service` change the header, hero, about, services, form, footer, `<title>` and meta description.
- [x] **Missing params:** with only `business` + `service`, every section renders and location lines hide cleanly.
- [x] **Invalid params:** `accent=red`, `logo=javascript:…`, `phone=abc`, `email=not-an-email`, `year=20x5` and blank `location` all fall back safely.
- [x] **Injection:** `business=<img src=x onerror=…>` renders as literal text.
- [x] **Responsive:** no horizontal overflow at 360px. Laptop and desktop layouts were checked at 1280px and 1440px.
- [x] **Mobile menu:** opens and closes, focus moves into the menu and is trapped, Escape closes it and returns focus to the toggle, background scroll locks, and links scroll to their sections.
- [x] **Navigation:** header, footer, scroll cue and "Back to top" scroll to real sections and move focus there.
- [x] **Form:** required-field errors, email-format error, focus on the first invalid field, and an honest demo message on a valid submission.
- [x] **Reduced motion:** no intro, no Lenis, no parallax or reveals, and all content visible immediately.
- [x] **Intro:** plays once per session, can be skipped with any key or click, and has a 3.5s safety timeout.
- [ ] Before launch: real images, real projects and stats, `VITE_FORM_ENDPOINT`, and a check of the `mailto:` mode on the target devices.
