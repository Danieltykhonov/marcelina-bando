import { OWNER } from './config.js';

// Підставляє контакти з config.js у всі місця з data-owner + карта Google.
export function fillContacts() {
  const map = {
    address: el => {
      el.textContent = OWNER.address;
      el.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OWNER.mapQuery)}`;
    },
    phone: el => {
      el.textContent = OWNER.phone;
      el.href = `tel:${OWNER.phoneHref}`;
    },
    email: el => {
      el.textContent = OWNER.email;
      el.href = `mailto:${OWNER.email}`;
    },
    hours: el => (el.textContent = OWNER.hours),
    instagram: el => (el.href = OWNER.instagram),
    booksy: el => (el.href = OWNER.booksy),
    amenities: el => (el.textContent = OWNER.amenities),
  };

  document.querySelectorAll('[data-owner]').forEach(el => map[el.dataset.owner]?.(el));

  const iframe = document.querySelector('[data-map]');
  if (iframe) {
    iframe.src = `https://www.google.com/maps?q=${encodeURIComponent(OWNER.mapQuery)}&z=16&output=embed`;
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
}
