# Placeholder image sources

The downloader script fetches temporary architectural/property photographs from the Unsplash image CDN. Search references included Unsplash's luxury mansion and luxury real-estate collections, plus a specific Unsplash living-room result. Check the current Unsplash License and image-page details before commercial publication. Replace all placeholders with client-owned or properly licensed images before launch.

- `hero-villa.jpg` — Unsplash image CDN photo ID `1757356657991-c3fd6e2e812e` (search result described as “Modern Luxury Mansion at Dusk”).
- `project-modern-home.jpg` — Unsplash image CDN photo ID `1600607687939-ce8a6c25118c`.
- `project-residence.jpg` — Unsplash image CDN photo ID `1600607687920-4e2a09cf159d`.
- `architecture-exterior.jpg` — Unsplash image CDN photo ID `1600585154340-be6161a56a0c`.
- `interior-living.jpg` — Unsplash image CDN photo ID `1600210492486-724fe5c67fb0`.
- `interior-detail.jpg` — Unsplash image CDN photo ID `1600566753086-00f18fb6b3ea`.
- `landscape-pool.jpg` — Unsplash image CDN photo ID `1600607687644-c7171b42498f`.
- `architecture-detail.jpg` — Unsplash image CDN photo ID `1600607687920-4e2a09cf159d`.

Note: the current execution environment could not connect to `images.unsplash.com`, so the actual JPG files are not embedded in this archive. Run `bash scripts/download-images.sh` from the website project root after copying the script, or download the URLs from the script manually.

## Showcase templates

Hotlinked from the Unsplash image CDN (free licence); IDs are listed in the code:

- `hotel`: `src/templates/hotel/data/photos.js` (the rest are the images above).
- `resto`: `src/templates/resto/data/site.js`. The page labels these "Foto contoh".
- `wedding`: no photographs; everything is drawn in CSS/SVG.

Replace all of them with the client's own photos before launch.

## Photo bundles (`?bundle=`)

Themed placeholder sets per template, picked with `?bundle=<id>` or the **bundle** dropdown in the dev panel:

| Template | Bundles |
| --- | --- |
| property | `tropical`, `city`, `japandi`, `cabin` |
| portfolio | `architecture`, `portrait`, `wedding`, `product`, `landscape`, `food` |
| hotel | `beach`, `mountain`, `ricefield` |
| resto | `streetfood`, `seafood`, `modern` (atmosphere shots only; dish photos stay matched to the menu) |
| service | `water`, `transport`, `health` (replaces the 17 default photos key by key) |
| wedding | none: the template has no photo slots |

All are free-licence Unsplash photos (Unsplash+ results are filtered out), hotlinked from `images.unsplash.com`. The photographer and source page of every photo are kept in `src/bundles/<template>.js` (`credit`, `page`).

To change them, edit the search queries in `scripts/bundles.spec.mjs` and run `npm run bundles` (or `npm run bundles -- hotel` for one template). The generator uses Unsplash's public web search, which needs no API key but is unofficial. Unsplash's own alt text is used and is sometimes wrong (one product photo is labelled "a roll of toilet paper" but shows a kraft coffee bag), so check new picks by eye.

## Service template (`?template=service`)

The default photos in `src/templates/publicservice/assets/images/` come from the standalone publicservice project: Unsplash photos (Unsplash License), re-encoded locally as WebP.
