// SAMPLE menu: common Indonesian dishes with example prices, not a real restaurant's menu.
// Replace with the owner's own list (names, prices, categories) before launch.
import { photos } from "./site";

const data = [
  // Hidangan utama
  { id: 1, cat: "utama", name: "Ayam Bakar Kecap", price: 35000, description: "Ayam kampung dibakar di atas arang, diolesi bumbu kecap manis-gurih." },
  { id: 2, cat: "utama", name: "Nasi Empal Penyet", price: 32000, description: "Empal sapi goreng yang dipenyet di atas sambal, dengan nasi hangat dan lalapan." },
  { id: 3, cat: "utama", name: "Rendang Sapi", price: 45000, description: "Daging sapi dimasak perlahan dalam santan dan rempah sampai bumbunya meresap." },
  { id: 4, cat: "utama", name: "Gurame Goreng", price: 65000, description: "Gurame utuh digoreng renyah, dengan kemangi segar dan dua pilihan sambal." },
  { id: 5, cat: "utama", name: "Sop Iga", price: 50000, description: "Iga sapi empuk dalam kuah bening berempah, dengan daun bawang dan jeruk nipis." },
  { id: 6, cat: "utama", name: "Gudeg Komplit", price: 35000, description: "Gudeg nangka muda dengan krecek, telur, dan ayam bumbu." },
  { id: 7, cat: "utama", name: "Bebek Goreng", price: 42000, description: "Bebek digoreng saat dipesan sampai renyah, dengan sambal korek pedas." },
  // Kriuk & kremes
  { id: 8, cat: "kriuk", name: "Gorengan Sepiring Bersama", price: 30000, description: "Sepiring besar tempe, tahu, bakwan, dan kremes untuk dinikmati bersama." },
  { id: 9, cat: "kriuk", name: "Tahu Tempe Bumbu Kacang", price: 18000, description: "Tahu dan tempe goreng dengan saus kacang manis-pedas." },
  { id: 10, cat: "kriuk", name: "Tempe Mendoan", price: 15000, description: "Tempe tipis berbalut adonan daun bawang, digoreng sebentar agar tetap lembut." },
  { id: 11, cat: "kriuk", name: "Perkedel Jagung", price: 15000, description: "Perkedel jagung manis, renyah di luar dan lembut di dalam." },
  { id: 12, cat: "kriuk", name: "Bakwan Sayur", price: 12000, description: "Bakwan renyah berisi kubis, wortel, dan tauge." },
  { id: 13, cat: "kriuk", name: "Pisang Goreng Gula Aren", price: 18000, description: "Pisang goreng tipis dengan siraman karamel gula aren." },
  // Pendamping & sambal
  { id: 14, cat: "pendamping", name: "Nasi Putih", price: 6000, description: "Nasi putih hangat." },
  { id: 15, cat: "pendamping", name: "Nasi Uduk", price: 9000, description: "Nasi gurih beraroma santan, serai, dan daun salam." },
  { id: 16, cat: "pendamping", name: "Sayur Asem", price: 15000, description: "Sayur berkuah asam segar dengan jagung, melinjo, dan labu siam." },
  { id: 17, cat: "pendamping", name: "Lalapan & Sambal Tiga Rasa", price: 10000, description: "Timun, kubis, dan kemangi dengan sambal terasi, sambal bawang, dan sambal ijo." },
  { id: 18, cat: "pendamping", name: "Ayam Krispi Anak", price: 20000, description: "Potongan ayam krispi tidak pedas, dengan saus tomat terpisah." },
  { id: 19, cat: "pendamping", name: "Telur Dadar Tebal", price: 12000, description: "Telur dadar tebal dengan daun bawang dan bawang merah." },
  // Minuman & penutup
  { id: 20, cat: "minuman", name: "Es Teh Jeruk Nipis", price: 8000, description: "Es teh segar dengan seiris jeruk nipis." },
  { id: 21, cat: "minuman", name: "Wedang Jahe", price: 12000, description: "Jahe geprek hangat dengan gula aren dan serai." },
  { id: 22, cat: "minuman", name: "Es Asam Jawa", price: 12000, description: "Asam jawa dan gula aren yang dingin, manis-asam." },
  { id: 23, cat: "minuman", name: "Kopi Tubruk", price: 10000, description: "Kopi bubuk kasar diseduh panas, pekat dan sederhana." },
  { id: 24, cat: "minuman", name: "Es Kelapa Muda", price: 18000, description: "Air dan daging kelapa muda dengan perasan jeruk nipis." },
  { id: 25, cat: "minuman", name: "Bubur Sumsum", price: 15000, description: "Bubur tepung beras lembut dengan gula aren dan santan." },
];

export const categories = [
  { id: "utama", label: "Hidangan Utama", photo: photos.ayamBakar },
  { id: "kriuk", label: "Kriuk & Kremes", photo: photos.gorengan },
  { id: "pendamping", label: "Pendamping & Sambal", photo: photos.nasiDaun },
  { id: "minuman", label: "Minuman & Penutup", photo: photos.esTeh },
];

// A closer stand-in for the few items with a matching photo; everything else uses its category's photo
const itemPhotos = {
  1: photos.ayamBakar,
  6: photos.gudeg,
  7: photos.ayamGoreng,
  8: photos.gorengan,
  9: photos.tofu,
  16: photos.sayur,
  20: photos.esTeh,
  23: photos.kopi,
};

export const rupiah = (n) => `Rp${n.toLocaleString("id-ID")}`;

const byId = Object.fromEntries(categories.map((c) => [c.id, c]));

export const menu = data.map((item) => {
  const category = byId[item.cat];
  return {
    id: item.id,
    name: item.name,
    price: item.price,
    priceLabel: rupiah(item.price),
    description: item.description,
    categoryId: category.id,
    categoryLabel: category.label,
    photo: itemPhotos[item.id] ?? category.photo ?? photos.table,
  };
});

export const menuById = Object.fromEntries(menu.map((item) => [item.id, item]));

export const priceRange = {
  min: Math.min(...data.map((i) => i.price)),
  max: Math.max(...data.map((i) => i.price)),
};
