import { openModal } from './modal.js';

// Делегування на списку сертифікатів → відкриваємо збільшене фото в модалці.
export function initCertificates() {
  const list = document.querySelector('[data-cert-list]');
  const preview = document.querySelector('[data-cert-preview]');
  const caption = document.querySelector('[data-cert-caption]');
  if (!list || !preview) return;

  list.addEventListener('click', event => {
    const card = event.target.closest('[data-cert-src]');
    if (!card) return;

    preview.src = card.dataset.certSrc;
    preview.alt = `Certyfikat: ${card.dataset.certTitle}`;
    caption.textContent = card.dataset.certTitle;
    openModal('certificate');
  });
}
