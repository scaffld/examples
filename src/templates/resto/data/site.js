// Business facts for the restaurant showcase. Everything comes from the URL (config/siteConfig.js);
// anything not given stays `null`, and the page shows a visible "belum diisi" placeholder for it.
import { siteConfig as c } from "../../../config/siteConfig.js";
import { restoMeta } from "../meta.js";
import { bundlePhotos } from "../../../bundles/index.js";

const mapQuery = c.mapQuery || c.address || (c.hasLocation ? `${c.business}, ${c.location}` : "");

export const site = {
  name: c.business,
  // The default headline is styled in the hero; a custom ?tagline= replaces it as plain text.
  tagline: c.tagline,
  customTagline: c.tagline !== restoMeta.tagline(),
  cuisine: c.service,
  logo: c.logo,

  address: c.address || c.hasLocation ? { street: c.address || null, locality: c.location || null } : null,
  // Free text from ?hours=, e.g. "Setiap hari, 09.00–21.00".
  hours: c.hours ? [{ days: c.hours }] : null,
  whatsapp: c.phoneDigits || null,
  phone: c.phone || null,
  instagram: null,
  mapsUrl: mapQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}` : null,
  mapsEmbedUrl: mapQuery ? `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed` : null,

  // Promotions and announcements. Leave empty when nothing is running: the section hides the slot.
  promotions: [],
};

// All photos below are stand-ins from Unsplash (free licence) of Indonesian food and kitchens, not the
// client's own dishes or room. While this flag is true the page labels them "Foto contoh".
export const PLACEHOLDER_PHOTOS = true;

const unsplash = (id) => `https://images.unsplash.com/photo-${id}`;

const defaultPhotos = {
  hero: {
    src: unsplash("1539755530862-00f623c00f52"),
    alt: "Aneka hidangan Indonesia tersaji di atas meja",
  },
  tungku: {
    src: unsplash("1695512937087-859dc39418bb"),
    alt: "Api menyala di dapur, di samping kompor",
  },
  interior: {
    src: unsplash("1716059003864-ab1a97e7909c"),
    alt: "Bangunan dengan deretan lampu yang menyala hangat",
  },
  flame: {
    src: unsplash("1694440859324-3147496edd56"),
    alt: "Wajan di atas panggangan dengan api yang menjilat",
  },
  wok: {
    src: unsplash("1486419952281-2b1734713e54"),
    alt: "Tangan memegang wajan di dapur",
  },
  wokFire: {
    src: unsplash("1575664579788-0ce4503c7e89"),
    alt: "Api besar menyala di atas wajan",
  },
  cook: {
    src: unsplash("1600565193348-f74bd3c7ccdf"),
    alt: "Juru masak berseragam putih sedang memasak",
  },
  table: {
    src: unsplash("1696572777898-765c7f33a4d5"),
    alt: "Meja dengan piring-piring lauk dan mangkuk nasi",
  },
  spread: {
    src: unsplash("1743674453123-93356ade2891"),
    alt: "Sepiring nasi dengan aneka lauk dan sayur",
  },
  feast: {
    src: unsplash("1638569099509-2f46eb4bb94e"),
    alt: "Piring hijau penuh aneka lauk",
  },
  tofu: {
    src: unsplash("1680173073730-852e0ec93bec"),
    alt: "Meja kayu dengan beberapa mangkuk hidangan",
  },
  ayamBakar: {
    src: unsplash("1645066803665-d16a79a21566"),
    alt: "Ayam bakar dengan sayuran di atas piring putih",
  },
  gudeg: {
    src: unsplash("1707528904076-6dbefcfe9b4d"),
    alt: "Hidangan di atas daun pisang di meja",
  },
  ayamGoreng: {
    src: unsplash("1732185269471-b62b52ca46f9"),
    alt: "Ayam goreng dan nasi di atas piring putih",
  },
  gorengan: {
    src: unsplash("1723169863726-fa6c9262c086"),
    alt: "Gorengan renyah di atas piring putih",
  },
  nasiDaun: {
    src: unsplash("1569058242252-623df46b5025"),
    alt: "Nasi dengan lauk goreng dan telur",
  },
  sayur: {
    src: unsplash("1572656306390-40a9fc3899f7"),
    alt: "Dua mangkuk sayur berkuah",
  },
  esTeh: {
    src: unsplash("1591142976360-f9a9733e77dd"),
    alt: "Segelas teh di dalam gelas bening",
  },
  kopi: {
    src: unsplash("1514432324607-a09d9b4aefdd"),
    alt: "Cangkir putih berisi kopi",
  },
};

// ?bundle= swaps the atmosphere shots (hero, kitchen, room); dish photos stay matched to the menu.
const bundle = bundlePhotos("resto", c.bundle) ?? {};

export const photos = Object.fromEntries(
  Object.entries(defaultPhotos).map(([key, photo]) => [
    key,
    bundle[key]
      ? { src: `https://images.unsplash.com/photo-${bundle[key].id}`, alt: bundle[key].alt || photo.alt }
      : photo,
  ]),
);

// Unsplash serves any width on request: build src + srcset from one id
export const img = (photo, width, ratio) => {
  const h = ratio ? `&h=${Math.round(width / ratio)}` : "";
  const at = (w) =>
    `${photo.src}?auto=format&fit=crop&q=72&w=${w}${ratio ? `&h=${Math.round(w / ratio)}` : ""}`;
  return {
    src: `${photo.src}?auto=format&fit=crop&q=72&w=${width}${h}`,
    srcSet: [0.5, 1, 1.5, 2]
      .map((m) => `${at(Math.round(width * m))} ${Math.round(width * m)}w`)
      .join(", "),
    alt: photo.alt,
  };
};
