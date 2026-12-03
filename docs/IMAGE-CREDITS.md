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
