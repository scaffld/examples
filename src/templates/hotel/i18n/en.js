import { brand } from '../brand.js'

const B = brand.name
const W = brand.where('en')
const s = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const list = (items) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

export default {
  meta: {
    home: `${B} | Holiday villas${W}`,
    villas: `Villas | ${B}`,
    cluster: `{name} villas | ${B}`,
    unit: `{label} | ${B}`,
    contact: `Contact | ${B}`,
    notFound: `Not found | ${B}`,
  },

  nav: {
    home: "Home",
    investment: "Investment",
    villas: "Villas",
    about: "About",
    contact: "Contact",
    book: "Book a stay",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeAria: `${B} home`,
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    language: "Language",
  },

  footer: {
    explore: "Explore",
    contact: "Contact",
    follow: "Follow",
    directions: "Get directions",
    rights: "All rights reserved.",
  },

  home: {
    hero: {
      line1: `Holiday villas${W},`,
      line2a: "made for ",
      em: "slow",
      line2b: " days.",
      sub: "Private pool and jacuzzi villas for families and groups. Stay for a weekend, or for the whole holiday.",
      explore: "Explore villas",
      invest: "Contact us",
      alt: "A modern villa at dusk, its windows lit warm against the sky",
    },
    intro: {
      lead: `${B} is a village of {n} holiday villas${W}.`,
      rest: "Fresh air, a private pool or jacuzzi at most front doors, and room for the whole family.",
      stats: {
        villas: "Villas to rent",
        clusters: "Clusters to choose from",
        bedrooms: "Bedrooms per villa",
        guests: "Guests per villa",
      },
    },
    clusters: {
      title: "Find the villa that fits your group.",
      count: ({ n, beds }) => `${s(n, "villa", "villas")}, ${beds} bedrooms`,
      alt: "{name} villas",
    },
    interior: {
      title: "Made for long weekends together.",
      body: "Every villa has its own living space, a mini kitchen and WiFi. Many add a rooftop, karaoke or a sunken lounge.",
      alt: "A bright villa living room with soft seating and large windows",
    },
    invest: {
      eyebrow: "Own a villa",
      title: `Own a villa${W}.`,
      body: "Some units in our newer clusters are for sale. Ask us which ones are still available.",
      tabs: "Clusters for sale",
      cta: "Ask about availability",
      alts: {
        Bougenville: "Two-storey villa with a pool terrace",
        Kamboja: "Villa with wide glass doors onto the garden",
        Anggrek: "Modern villa with a stone and timber front",
      },
    },
    arrival: {
      title: "Come and see it first.",
      body: "Visit our marketing office at the entrance. Parks, cafes and the town centre are a short drive away.",
      nearby: "See what's nearby",
      alt: "Green hills and rooftops around the villas",
    },
  },

  cta: {
    title: `Planning a trip${W}?`,
    sub: "We reply on WhatsApp.",
    orEmail: "Or email",
  },

  villas: {
    title: ({ n, c }) => `${s(n, "villa", "villas")}, ${s(c, "cluster", "clusters")}.`,
    sub: "Every villa sleeps {g} guests. Start with a cluster, or filter all villas below.",
    all: "All villas",
    rowAlt: "{name} villas from the street",
    describe: (v) => {
      const first = `${v.villas === 1 ? "One villa" : `${v.villas} villas`} with ${v.bedrooms} bedrooms, each sleeping ${v.guests} guests.`;
      if (v.villas === 1) {
        const extras = [v.pools && "a private pool", v.jacuzzis && "a jacuzzi"].filter(Boolean);
        return extras.length ? `${first} It has ${list(extras)}.` : first;
      }
      const parts = [
        v.pools && `${v.pools === v.villas ? "every one" : v.pools} with a private pool`,
        v.jacuzzis && `${v.jacuzzis === v.villas ? "every one" : v.jacuzzis} with a jacuzzi`,
      ].filter(Boolean);
      if (!parts.length) return first;
      const line = list(parts);
      return `${first} ${line[0].toUpperCase()}${line.slice(1)}.`;
    },
  },

  grid: {
    all: "All",
    pool: "Private pool",
    jacuzzi: "Jacuzzi",
    anySize: "Any size",
    beds: "{b} BR",
    showing: ({ n }) => `Showing ${s(n, "villa", "villas")}`,
    typeGroup: "Filter by type",
    bedsGroup: "Filter by bedrooms",
    emptyTitle: "No villas match both filters.",
    emptyBody: "Try another bedroom count, or clear the filters to see everything.",
    clear: "Clear filters",
  },

  card: {
    specs: (u) => `${s(u.bedrooms, "bedroom", "bedrooms")}, ${s(u.bathrooms, "bath", "baths")}, ${u.capacity} guests`,
    villa: "Villa {code}",
    alt: "Inside {label}",
  },

  cluster: {
    stats: {
      villas: ({ n }) => (n === 1 ? "Villa" : "Villas"),
      bedrooms: "Bedrooms",
      pools: "With private pool",
      jacuzzis: "With jacuzzi",
    },
    inside: "Inside {name}",
    openPhoto: "Open photo {i} of {name}",
    choose: "Choose a villa",
    next: "Next cluster",
    heroAlt: "{name} villas from the street",
    notFound: "We couldn't find that cluster.",
    seeAll: "See all villas",
  },

  unit: {
    describe: (u) => {
      const extras = [s(u.bathrooms, "bathroom", "bathrooms"), u.pool && "a private pool", u.jacuzzi && "a jacuzzi", u.rooftop && "a rooftop"].filter(Boolean);
      return `A ${u.bedrooms}-bedroom villa with ${list(extras)}. Sleeps ${u.capacity} guests.`;
    },
    photosNote: "Photos show the {label} villa type.",
    bedrooms: ({ n }) => (n === 1 ? "Bedroom" : "Bedrooms"),
    bathrooms: ({ n }) => (n === 1 ? "Bathroom" : "Bathrooms"),
    guests: "Guests",
    highlights: "Highlights",
    amenities: "In the villa",
    stayAt: "Stay at {code}",
    stayBody: "Send your dates and group size. We confirm availability and the rate on WhatsApp.",
    call: "Prefer to call?",
    moreIn: "More in {name}",
    seeAll: "See all {n}",
    notFound: "We couldn't find that villa.",
    backCluster: "See {name} villas",
  },

  gallery: {
    open: "Open photos full screen",
    prev: "Previous photo",
    next: "Next photo",
    show: "Show photo {i}",
    photo: "{alt}, photo {i}",
    viewer: "Photo viewer",
    close: "Close photos",
    counter: "Photo {i} of {n}",
  },

  breadcrumb: "Breadcrumb",

  contact: {
    title: "Plan your stay.",
    sub: "Send your dates and group size. We confirm availability and the rate on WhatsApp.",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Address",
    copyPhone: "phone number",
    copyEmail: "email address",
    copyAddress: "address",
    follow: "Follow along",
    nearbyTitle: `Around ${B}`,
    nearbyBody: "Parks, gardens and places to eat are close by. The list below is a sample until the owner confirms it.",
    openMaps: "Open in Google Maps",
    formAria: "Booking request",
    map: `Map showing ${B}${W}`,
  },

  destinations: {
    within: "Within 5 km",
    further: "Worth the drive",
    note: `Sample places and distances from ${B}. Each link searches Google Maps.`,
    directions: "Directions",
  },

  copy: {
    copy: "Copy {label}",
    copied: "{label} copied",
  },

  form: {
    name: "Your name",
    villa: "Villa",
    villaHint: "Not sure yet? Leave it on any villa and tell us your group size.",
    anyVilla: "Any available villa",
    option: ({ label, bedrooms, pool, jacuzzi }) => `${label} (${bedrooms} BR${pool ? ", private pool" : jacuzzi ? ", jacuzzi" : ""})`,
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    fewer: "One fewer guest",
    more: "One more guest",
    notes: "Anything else? (optional)",
    notesHint: "Arrival time, celebrations, extra beds.",
    disclaimer: "This opens WhatsApp with your details filled in. Nothing is sent until you press send.",
    errors: {
      name: "Please add your name.",
      checkIn: "Choose a check-in date.",
      past: "Check-in can't be in the past.",
      checkOut: "Choose a check-out date.",
      order: "Check-out must be after check-in.",
    },
    msg: {
      hello: `Hello ${B}, I'd like to book a stay.`,
      name: "Name",
      villa: "Villa",
      checkIn: "Check-in",
      checkOut: "Check-out",
      nights: ({ n }) => s(n, "night", "nights"),
      guests: "Guests",
      notes: "Notes",
    },
    sent: {
      title: "Your message is ready in WhatsApp.",
      body: "Press send there and we'll reply with availability and the rate. If WhatsApp didn't open, use the button below.",
      open: "Open WhatsApp",
      edit: "Edit details",
    },
  },

  notFound: {
    title: "This page is not here.",
    body: "The link may be old, or the villa code may have changed.",
    home: "Back to home",
  },

  features: {},

};
