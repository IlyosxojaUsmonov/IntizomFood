/**
 * NAMUNA MA'LUMOT — bu yerdagi narxlar va menyular DEMO sifatida
 * yozilgan. Haqiqiy paket nomlari (Prosta dieta, Standart dieta,
 * Belok standart, Belok premium) va 800–6000 kkal diapazoni
 * @intizomfood profilidan olingan, lekin aniq narx va menyu
 * tarkibini haqiqiysi bilan almashtirish kerak.
 */
const PRODUCTS = [
  {
    id: 'prosta',
    name: 'Prosta dieta',
    tagline: "Qat'iy ozish uchun boshlang'ich dastur",
    kcalMin: 800,
    kcalMax: 1300,
    price: 95000,
    goal: 'Ozish',
    menu: [
      ['Nonushta', "Bug'da pishirilgan tuxum + sabzavotlar"],
      ['Tushlik', "Grilangan tovuq ko'kragi + bug'dagi brokkoli"],
      ['Kechki ovqat', "Dukkakli sabzavot sho'rva + yashil salat"],
    ],
  },
  {
    id: 'standart',
    name: 'Standart dieta',
    tagline: 'Muvozanatli ozish va vazn saqlash',
    kcalMin: 1300,
    kcalMax: 1900,
    price: 120000,
    goal: 'Ozish',
    menu: [
      ['Nonushta', "Suli botqasi + mavsumiy meva + yong'oq"],
      ['Tushlik', "Baliq yoki tovuq + bulg'ur + sabzavot salat"],
      ['Kechki ovqat', "Sabzavotli omlet + tvorog"],
    ],
  },
  {
    id: 'belok-standart',
    name: 'Belok standart',
    tagline: "Faol turmush tarzi va sport uchun oqsilga boy ratsion",
    kcalMin: 1900,
    kcalMax: 2600,
    price: 145000,
    goal: 'Massa olish',
    menu: [
      ['Nonushta', "Tvorog + tuxum oqi + banan"],
      ['Tushlik', "Mol go'shti yoki tovuq ko'kragi + kinoa + sabzavot"],
      ['Kunduzgi snack', "Protein + yong'oq aralashmasi"],
      ['Kechki ovqat', "Baliq + bug'dagi sabzavotlar"],
    ],
  },
  {
    id: 'belok-premium',
    name: 'Belok premium',
    tagline: "Mushak massasini oshirish uchun yuqori energiyali ratsion",
    kcalMin: 2600,
    kcalMax: 6000,
    price: 180000,
    goal: 'Massa olish',
    menu: [
      ['Nonushta', "4 ta tuxum oqi + suli botqasi + asal"],
      ['Tushlik', "Mol go'shti + bulg'ur + katta sabzavot salat"],
      ['Kunduzgi snack', "Tvorog + yong'oq aralashmasi"],
      ['Kechki ovqat', "Losos yoki tovuq + kinoa + sabzavot"],
    ],
  },
];

function formatPrice(som) {
  return som.toLocaleString('ru-RU').replace(/,/g, ' ') + " so'm";
}

function matchProductByKcal(kcal) {
  return (
    PRODUCTS.find((p) => kcal >= p.kcalMin && kcal <= p.kcalMax) ||
    PRODUCTS[PRODUCTS.length - 1]
  );
}
