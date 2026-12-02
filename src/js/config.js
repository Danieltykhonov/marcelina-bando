// ─────────────────────────────────────────────────────────────
//  Усі дані власниці в одному місці — міняй тільки тут.
//  Адреса, послуги й ціни — з профілю Booksy (листопад 2026).
//  Телефон і email на Booksy не показані — підстав реальні.
// ─────────────────────────────────────────────────────────────
import aboutPhoto from "../images/about-us.jpeg";

export const OWNER = {
  name: "M. Bando Aesthetic",
  person: "Marcelina Bańdo",
  phone: "+48 000 000 000", // TODO: реальний номер
  phoneHref: "+48000000000",
  email: "kontakt@mbandoaesthetic.pl", // TODO: реальний email
  address: "ul. Mieczysława Pszona 1/56, 31-462 Kraków",
  mapQuery: "Mieczysława Pszona 1, 31-462 Kraków",
  hours: "Wg grafiku — wolne terminy na Booksy",
  amenities: "Parking · płatność kartą · Wi-Fi",
  instagram: "https://www.instagram.com/marcelina_bando/",
  booksy:
    "https://booksy.com/pl-pl/351274_m-bando-aesthetic_medycyna-estetyczna_8820_krakow",
};

// Ключ Web3Forms (безкоштовно: https://web3forms.com → вводиш email власниці → отримуєш access key).
// Поклади його у файл .env як VITE_WEB3FORMS_KEY=xxxx. Без ключа форма працює в демо-режимі.
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";

// Фото з Unsplash (безкоштовна ліцензія) — тимчасові. Найкраще замінити на роботи
// Марцеліни з її Instagram/Booksy (за її згодою) і покласти їх у src/img.
// fallback — запасне посилання, якщо перше не відкриється.
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80`;
const dl = (id) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=1600`;

export const IMAGES = {
  heroConsult: {
    src: `${u("photo-1570172619644-dfd03ed5d881")}&w=1920`,
    fallback: dl("77vZsyvV0bg"),
  },
  heroLongevity: {
    src: `${u("photo-1600334089648-b0d9d3028eb2")}&w=1920`,
    fallback: dl("kHtklMeIyqw"),
  },
  heroHydro: {
    src: `${u("photo-1515377905703-c4788e51af15")}&w=1920`,
    fallback: dl("UNRW1dD2xjI"),
  },
  servicePlasma: {
    src: `${u("photo-1570172619644-dfd03ed5d881")}&w=900`,
    fallback: dl("77vZsyvV0bg"),
  },
  serviceCollagen: {
    src: `${u("photo-1600334089648-b0d9d3028eb2")}&w=900`,
    fallback: dl("kHtklMeIyqw"),
  },
  serviceLips: {
    src: `${u("photo-1487412947147-5cebf100ffc2")}&w=900`,
    fallback: dl("77vZsyvV0bg"),
  },
  care: {
    src: `${u("photo-1515377905703-c4788e51af15")}&w=1200`,
    fallback: dl("UNRW1dD2xjI"),
  },
  about: { src: aboutPhoto },
};
