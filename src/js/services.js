import { services, featuredServices } from './services-data.js';
import { openModal } from './modal.js';

const cardTemplate = ({ id, title, tag, image, alt, description, benefits, duration, price }, index) => `
  <li class="service-card" data-aos="fade-up" data-aos-delay="${index * 120}">
    <div class="service-card__media">
      <img src="${image.src}" data-fallback="${image.fallback}" alt="${alt}" loading="lazy" />
      <span class="service-card__tag">${tag}</span>
    </div>
    <div class="service-card__body">
      <h3 class="service-card__title">${title}</h3>
      <p class="service-card__text">${description}</p>
      <ul class="service-card__benefits">
        ${benefits.map(item => `<li>${item}</li>`).join('')}
      </ul>
      <div class="service-card__footer">
        <div class="service-card__meta">
          <span class="service-card__price">${price}</span>
          <span class="service-card__duration">${duration}</span>
        </div>
        <button class="btn btn--primary btn--sm" type="button" data-action="book" data-id="${id}">
          Zarezerwuj
        </button>
      </div>
    </div>
  </li>`;

export function renderServices() {
  const list = document.querySelector('[data-services-list]');
  if (!list) return;

  list.innerHTML = featuredServices.map(cardTemplate).join('');

  // ДЕЛЕГУВАННЯ: один слухач на весь <ul> замість слухача на кожній кнопці.
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-action="book"]');
    if (!button) return;
    openModal('booking', { service: button.dataset.id });
  });
}

// Заповнюємо <select> у формі запису тим самим масивом.
export function fillServiceSelect() {
  const select = document.querySelector('[data-service-select]');
  if (!select) return;
  select.innerHTML =
    '<option value="" disabled selected>Wybierz usługę</option>' +
    services.map(({ id, title }) => `<option value="${id}">${title}</option>`).join('');
}
