import { IMAGES } from './config.js';

// Масив послуг (дані з Booksy, ціни базові — без тимчасових знижок).
// featured: true → показується карткою в секції «Usługi» (зараз 3).
// Усі послуги потрапляють у <select> форми запису.
export const services = [
  {
    id: 'osocze',
    featured: true,
    title: 'Terapie autologiczne',
    tag: 'Regeneracja',
    image: IMAGES.servicePlasma,
    alt: 'Zabieg pielęgnacyjny na twarz w gabinecie',
    description:
      'Osocze lub fibryna bogatopłytkowa z Twojej własnej krwi. Naturalny sposób, by pobudzić skórę do regeneracji — także w delikatnej okolicy oka.',
    benefits: ['Osocze bogatopłytkowe', 'Fibryna bogatopłytkowa', 'Wersja łączona i okolica oka'],
    duration: '1 h',
    price: 'od 550 zł',
  },
  {
    id: 'collagen-rebuild',
    featured: true,
    title: 'Collagen Rebuild',
    tag: 'Autorska terapia',
    image: IMAGES.serviceCollagen,
    alt: 'Relaks podczas zabiegu na twarz',
    description:
      'Terapia regeneracyjna łącząca osocze bogatopłytkowe z dobranym tropokolagenem — dla jędrności i odbudowy skóry.',
    benefits: ['Osocze + tropokolagen', 'Poprawa jędrności', 'Indywidualny dobór preparatu'],
    duration: '1 h 30 min',
    price: '950 zł',
  },
  {
    id: 'usta',
    featured: true,
    title: 'Modelowanie ust',
    tag: 'Usta',
    image: IMAGES.serviceLips,
    alt: 'Portret kobiety o zadbanej cerze',
    description:
      'Modelowanie ust kwasem hialuronowym z dbałością o proporcje i naturalny efekt. Wykonuję także rozpuszczanie wcześniejszych wypełnień.',
    benefits: ['Kwas hialuronowy', 'Naturalne proporcje', 'Możliwe rozpuszczanie ust'],
    duration: '1 h',
    price: '850 zł',
  },

  // ── Не показуються карткою, але доступні у формі запису та в банерах ──
  { id: 'konsultacja', title: 'Konsultacja', duration: '40 min', price: '100 zł' },
  { id: 'sisthaema', title: 'Sisthaema Duo Longevity', duration: '1 h 30 min', price: '1 300 zł' },
  { id: 'neauvia', title: 'Neauvia Organic Hydro Deluxe (3 zabiegi)', duration: '30 min', price: '1 000 zł' },
  { id: 'skin', title: 'Zabiegi SKIN Simple Nutrition', duration: 'od 50 min', price: 'od 250 zł' },
  { id: 'stymulatory', title: 'Stymulatory tkankowe', duration: 'od 30 min', price: 'od 400 zł' },
];

export const featuredServices = services.filter(service => service.featured);
