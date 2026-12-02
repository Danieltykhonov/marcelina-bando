import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay, Keyboard, A11y } from 'swiper/modules';
import 'swiper/css';

import { IMAGES } from './config.js';

// Банери в hero — масив, щоб легко додавати нові акції.
const heroSlides = [
  {
    eyebrow: 'Pierwszy krok',
    title: 'Konsultacja <em>z planem</em> dla Twojej skóry',
    text: 'Rozmowa, analiza potrzeb skóry i dobór terapii. 40 minut, po których wiesz, od czego zacząć.',
    cta: 'Umów konsultację',
    service: 'konsultacja',
    image: IMAGES.heroConsult,
    alt: 'Zabieg pielęgnacyjny na twarz',
  },
  {
    eyebrow: 'Stymulator tkankowy',
    title: 'Sisthaema <em>Duo Longevity</em>',
    text: 'Dwuetapowy zabieg nastawiony na długotrwałą poprawę gęstości, elastyczności i objętości skóry.',
    cta: 'Zarezerwuj zabieg',
    service: 'sisthaema',
    image: IMAGES.heroLongevity,
    alt: 'Relaks w gabinecie podczas zabiegu',
  },
  {
    eyebrow: 'Seria 3 zabiegów',
    title: 'Neauvia <em>Hydro Deluxe</em>',
    text: 'Głębokie nawilżenie kwasem hialuronowym i krzemem organicznym — dla skóry odwodnionej, zmęczonej i szarej.',
    cta: 'Zapisz się na serię',
    service: 'neauvia',
    image: IMAGES.heroHydro,
    alt: 'Spokojne wnętrze gabinetu kosmetycznego',
  },
];

const slideTemplate = ({ eyebrow, title, text, cta, service, image, alt }, index) => `
  <div class="swiper-slide hero__slide">
    <img class="hero__bg" src="${image.src}" data-fallback="${image.fallback}" alt="${alt}"
      ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
    <div class="hero__overlay"></div>
    <div class="container hero__content">
      <p class="hero__eyebrow">${eyebrow}</p>
      <h1 class="hero__title">${title}</h1>
      <p class="hero__text">${text}</p>
      <div class="hero__actions">
        <button class="btn btn--gold" type="button" data-modal-open="booking" data-service="${service}">${cta}</button>
        <a class="btn btn--outline-light" href="#uslugi">Zobacz usługi</a>
      </div>
    </div>
  </div>`;

export function initHero() {
  const wrapper = document.querySelector('[data-hero-slides]');
  if (!wrapper) return;

  wrapper.innerHTML = heroSlides.map(slideTemplate).join('');

  return new Swiper('[data-hero-swiper]', {
    modules: [Navigation, Pagination, Autoplay, Keyboard, A11y],
    loop: true,
    speed: 900,
    grabCursor: true,
    autoplay: { delay: 6500, disableOnInteraction: false, pauseOnMouseEnter: true },
    keyboard: { enabled: true },
    navigation: { prevEl: '[data-hero-prev]', nextEl: '[data-hero-next]' },
    pagination: {
      el: '[data-hero-pagination]',
      clickable: true,
      renderBullet: (i, className) =>
        `<button class="${className}" type="button" aria-label="Slajd ${i + 1}"><span>0${i + 1}</span></button>`,
    },
    a11y: { prevSlideMessage: 'Poprzedni slajd', nextSlideMessage: 'Następny slajd' },
  });
}
