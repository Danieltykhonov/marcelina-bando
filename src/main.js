import AOS from 'aos';
import 'aos/dist/aos.css';
import './css/styles.css';

import { fillStaticImages, initImageFallback } from './js/images.js';
import { initHeader } from './js/header.js';
import { initHero } from './js/hero.js';
import { renderServices, fillServiceSelect } from './js/services.js';
import { initModals } from './js/modal.js';
import { initCertificates } from './js/certificates.js';
import { initForms } from './js/forms.js';
import { fillContacts } from './js/contacts.js';

initImageFallback();

// Спочатку рендеримо динамічну розмітку (hero, послуги)...
initHero();
renderServices();
fillServiceSelect();
fillStaticImages();
fillContacts();

// ...потім вішаємо слухачі на кнопки, які вже є в DOM
initHeader();
initModals();
initCertificates();
initForms();

AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
});
