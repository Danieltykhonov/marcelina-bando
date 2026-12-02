import { IMAGES } from './config.js';

// Ставить src для статичних <img data-img="key"> з конфігу.
export function fillStaticImages() {
  document.querySelectorAll('[data-img]').forEach(img => {
    const data = IMAGES[img.dataset.img];
    if (!data) return;
    img.src = data.src;
    img.dataset.fallback = data.fallback;
  });
}

// Якщо фото не завантажилось — пробуємо запасне посилання, потім показуємо м'який градієнт.
// Слухач на document у фазі capture, бо подія error не спливає (не bubbling).
export function initImageFallback() {
  document.addEventListener(
    'error',
    event => {
      const img = event.target;
      if (!(img instanceof HTMLImageElement)) return;

      if (img.dataset.fallback && !img.dataset.triedFallback) {
        img.dataset.triedFallback = 'true';
        img.src = img.dataset.fallback;
        return;
      }
      img.classList.add('is-broken');
    },
    true
  );
}
