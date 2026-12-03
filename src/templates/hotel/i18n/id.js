import { brand } from '../brand.js'

const B = brand.name
const W = brand.where('id')
const list = (items) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} dan ${items.at(-1)}`);

export default {
  meta: {
    home: `${B} | Vila liburan${W}`,
    villas: `Vila | ${B}`,
    cluster: `Vila {name} | ${B}`,
    unit: `{label} | ${B}`,
    contact: `Kontak | ${B}`,
    notFound: `Tidak ditemukan | ${B}`,
  },

  nav: {
    home: "Beranda",
    investment: "Investasi",
    villas: "Vila",
    about: "Tentang",
    contact: "Kontak",
    book: "Pesan vila",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    homeAria: `Beranda ${B}`,
    toDark: "Ganti ke mode gelap",
    toLight: "Ganti ke mode terang",
    language: "Bahasa",
  },

  footer: {
    explore: "Jelajahi",
    contact: "Kontak",
    follow: "Ikuti",
    directions: "Petunjuk arah",
    rights: "Hak cipta dilindungi.",
  },

  home: {
    hero: {
      line1: `Vila liburan${W},`,
      line2a: "untuk hari-hari yang ",
      em: "santai",
      line2b: ".",
      sub: "Vila dengan kolam renang pribadi dan jacuzzi untuk keluarga dan rombongan. Menginap akhir pekan, atau sepanjang liburan.",
      explore: "Lihat vila",
      invest: "Hubungi kami",
      alt: "Vila modern saat senja, jendelanya menyala hangat di bawah langit",
    },
    intro: {
      lead: `${B} adalah kawasan {n} vila liburan${W}.`,
      rest: "Udara segar, kolam renang pribadi atau jacuzzi di hampir setiap vila, dan ruang lega untuk seluruh keluarga.",
      stats: {
        villas: "Vila disewakan",
        clusters: "Klaster pilihan",
        bedrooms: "Kamar tidur per vila",
        guests: "Tamu per vila",
      },
    },
    clusters: {
      title: "Temukan vila yang pas untuk rombongan Anda.",
      count: ({ n, beds }) => `${n} vila, ${beds} kamar tidur`,
      alt: "Vila {name}",
    },
    interior: {
      title: "Untuk akhir pekan panjang bersama.",
      body: "Setiap vila punya ruang keluarga sendiri, dapur mini, dan WiFi. Banyak yang juga dilengkapi rooftop, karaoke, atau sunken lounge.",
      alt: "Ruang keluarga vila yang terang dengan sofa empuk dan jendela lebar",
    },
    invest: {
      eyebrow: "Miliki vila",
      title: `Miliki vila${W}.`,
      body: "Sebagian unit di klaster terbaru kami dijual. Tanyakan unit mana yang masih tersedia.",
      tabs: "Klaster yang dijual",
      cta: "Tanyakan ketersediaan",
      alts: {
        Bougenville: "Vila dua lantai dengan teras kolam",
        Kamboja: "Vila dengan pintu kaca lebar ke taman",
        Anggrek: "Vila modern dengan fasad batu dan kayu",
      },
    },
    arrival: {
      title: "Datang dan lihat langsung.",
      body: "Kunjungi kantor pemasaran kami di gerbang masuk. Taman rekreasi, kafe, dan pusat kota hanya sebentar berkendara.",
      nearby: "Lihat tempat wisata terdekat",
      alt: "Perbukitan hijau dan atap rumah di sekitar vila",
    },
  },

  cta: {
    title: `Berencana liburan${W}?`,
    sub: "Kami balas lewat WhatsApp.",
    orEmail: "Atau email ke",
  },

  villas: {
    title: ({ n, c }) => `${n} vila, ${c} klaster.`,
    sub: "Setiap vila muat {g} tamu. Mulai dari klaster, atau saring semua vila di bawah.",
    all: "Semua vila",
    rowAlt: "Vila {name} dari depan",
    describe: (v) => {
      const first = `${v.villas === 1 ? "Satu vila" : `${v.villas} vila`} dengan ${v.bedrooms} kamar tidur, masing-masing muat ${v.guests} tamu.`;
      if (v.villas === 1) {
        const extras = [v.pools && "kolam renang pribadi", v.jacuzzis && "jacuzzi"].filter(Boolean);
        return extras.length ? `${first} Dilengkapi ${list(extras)}.` : first;
      }
      const parts = [
        v.pools && `${v.pools === v.villas ? "semuanya" : v.pools} dengan kolam renang pribadi`,
        v.jacuzzis && `${v.jacuzzis === v.villas ? "semuanya" : v.jacuzzis} dengan jacuzzi`,
      ].filter(Boolean);
      if (!parts.length) return first;
      const line = list(parts);
      return `${first} ${line[0].toUpperCase()}${line.slice(1)}.`;
    },
  },

  grid: {
    all: "Semua",
    pool: "Kolam pribadi",
    jacuzzi: "Jacuzzi",
    anySize: "Semua ukuran",
    beds: "{b} KT",
    showing: "Menampilkan {n} vila",
    typeGroup: "Saring berdasarkan tipe",
    bedsGroup: "Saring berdasarkan kamar tidur",
    emptyTitle: "Tidak ada vila yang cocok dengan kedua filter.",
    emptyBody: "Coba jumlah kamar lain, atau hapus filter untuk melihat semuanya.",
    clear: "Hapus filter",
  },

  card: {
    specs: (u) => `${u.bedrooms} kamar tidur, ${u.bathrooms} kamar mandi, ${u.capacity} tamu`,
    villa: "Vila {code}",
    alt: "Interior {label}",
  },

  cluster: {
    stats: {
      villas: () => "Vila",
      bedrooms: "Kamar tidur",
      pools: "Dengan kolam pribadi",
      jacuzzis: "Dengan jacuzzi",
    },
    inside: "Interior {name}",
    openPhoto: "Buka foto {i} dari {name}",
    choose: "Pilih vila",
    next: "Klaster berikutnya",
    heroAlt: "Vila {name} dari depan",
    notFound: "Klaster itu tidak ditemukan.",
    seeAll: "Lihat semua vila",
  },

  unit: {
    describe: (u) => {
      const extras = [`${u.bathrooms} kamar mandi`, u.pool && "kolam renang pribadi", u.jacuzzi && "jacuzzi", u.rooftop && "rooftop"].filter(Boolean);
      return `Vila ${u.bedrooms} kamar tidur dengan ${list(extras)}. Muat ${u.capacity} tamu.`;
    },
    photosNote: "Foto menampilkan tipe vila {label}.",
    bedrooms: () => "Kamar tidur",
    bathrooms: () => "Kamar mandi",
    guests: "Tamu",
    highlights: "Fitur unggulan",
    amenities: "Fasilitas vila",
    stayAt: "Menginap di {code}",
    stayBody: "Kirim tanggal dan jumlah tamu Anda. Kami konfirmasi ketersediaan dan harga lewat WhatsApp.",
    call: "Lebih suka telepon?",
    moreIn: "Vila lain di {name}",
    seeAll: "Lihat semua ({n})",
    notFound: "Vila itu tidak ditemukan.",
    backCluster: "Lihat vila {name}",
  },

  gallery: {
    open: "Buka foto layar penuh",
    prev: "Foto sebelumnya",
    next: "Foto berikutnya",
    show: "Tampilkan foto {i}",
    photo: "{alt}, foto {i}",
    viewer: "Penampil foto",
    close: "Tutup foto",
    counter: "Foto {i} dari {n}",
  },

  breadcrumb: "Navigasi halaman",

  contact: {
    title: "Rencanakan liburan Anda.",
    sub: "Kirim tanggal dan jumlah tamu Anda. Kami konfirmasi ketersediaan dan harga lewat WhatsApp.",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Alamat",
    copyPhone: "nomor telepon",
    copyEmail: "alamat email",
    copyAddress: "alamat",
    follow: "Ikuti kami",
    nearbyTitle: `Sekitar ${B}`,
    nearbyBody: "Taman, kebun, dan tempat makan ada di dekat sini. Daftar di bawah masih contoh sampai pemilik mengonfirmasi.",
    openMaps: "Buka di Google Maps",
    formAria: "Permintaan pemesanan",
    map: `Peta lokasi ${B}${W}`,
  },

  destinations: {
    within: "Dalam radius 5 km",
    further: "Sedikit lebih jauh",
    note: `Contoh tempat dan jarak dari ${B}. Setiap tautan membuka pencarian di Google Maps.`,
    directions: "Petunjuk arah",
  },

  copy: {
    copy: "Salin {label}",
    copied: "{label} disalin",
  },

  form: {
    name: "Nama Anda",
    villa: "Vila",
    villaHint: "Belum yakin? Biarkan di vila mana saja dan sebutkan jumlah rombongan Anda.",
    anyVilla: "Vila mana saja yang tersedia",
    option: ({ label, bedrooms, pool, jacuzzi }) => `${label} (${bedrooms} KT${pool ? ", kolam pribadi" : jacuzzi ? ", jacuzzi" : ""})`,
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Jumlah tamu",
    fewer: "Kurangi satu tamu",
    more: "Tambah satu tamu",
    notes: "Ada hal lain? (opsional)",
    notesHint: "Jam kedatangan, acara spesial, kasur tambahan.",
    disclaimer: "Ini akan membuka WhatsApp dengan detail Anda terisi. Tidak ada yang terkirim sampai Anda menekan kirim.",
    errors: {
      name: "Mohon isi nama Anda.",
      checkIn: "Pilih tanggal check-in.",
      past: "Tanggal check-in tidak boleh sudah lewat.",
      checkOut: "Pilih tanggal check-out.",
      order: "Check-out harus setelah check-in.",
    },
    msg: {
      hello: `Halo ${B}, saya ingin memesan vila.`,
      name: "Nama",
      villa: "Vila",
      checkIn: "Check-in",
      checkOut: "Check-out",
      nights: ({ n }) => `${n} malam`,
      guests: "Jumlah tamu",
      notes: "Catatan",
    },
    sent: {
      title: "Pesan Anda sudah siap di WhatsApp.",
      body: "Tekan kirim di sana, lalu kami balas dengan ketersediaan dan harga. Kalau WhatsApp tidak terbuka, pakai tombol di bawah.",
      open: "Buka WhatsApp",
      edit: "Ubah detail",
    },
  },

  notFound: {
    title: "Halaman ini tidak ada.",
    body: "Tautannya mungkin sudah lama, atau kode vilanya sudah berubah.",
    home: "Kembali ke beranda",
  },

  // Facility names as stored in the data (English) -> Indonesian.
  features: {
    "Private Pool": "Kolam renang pribadi",
    Jacuzzi: "Jacuzzi",
    Rooftop: "Rooftop",
    "Sunken Lounge": "Sunken lounge",
    "Smart TV + Karaoke": "Smart TV + karaoke",
    Karaoke: "Karaoke",
    Playground: "Taman bermain",
    Swing: "Ayunan",
    "Mini Bar": "Mini bar",
    WiFi: "WiFi",
    "Mini Kitchen": "Dapur mini",
    Carport: "Carport",
    "2 Carports": "2 carport",
    "Living Room": "Ruang keluarga",
    "2 Living Rooms": "2 ruang keluarga",
    Balcony: "Balkon",
    "2 Balconies": "2 balkon",
    "Smart TV": "Smart TV",
    "2 Smart TV": "2 Smart TV",
    "3 Smart TV": "3 Smart TV",
    "5 Smart TV": "5 Smart TV",
    "Dining Room": "Ruang makan",
    "Dining Area": "Area makan",
    Mushola: "Musala",
    "Outdoor Space": "Ruang terbuka",
  },

};
