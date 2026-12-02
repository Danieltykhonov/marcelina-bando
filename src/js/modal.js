// Універсальні модалки: booking, contact, certificate.
// Відкриття: openModal('booking', { service: 'masaz' })
// Закриття: хрестик, клік по бекдропу, Escape.

let activeModal = null;
let lastFocused = null;

const getModal = name => document.querySelector(`[data-modal="${name}"]`);

function onKeydown(event) {
  if (event.key === 'Escape') closeModal();
}

function onBackdropClick(event) {
  if (event.target === event.currentTarget) closeModal();
}

export function openModal(name, payload = {}) {
  const modal = getModal(name);
  if (!modal) return;
  if (activeModal) closeModal({ restoreFocus: false });

  // Якщо прийшла послуга — одразу обираємо її в select
  if (payload.service) {
    const select = modal.querySelector('[name="service"]');
    if (select) select.value = payload.service;
  }

  lastFocused = document.activeElement;
  activeModal = modal;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');

  modal.addEventListener('click', onBackdropClick);
  document.addEventListener('keydown', onKeydown);

  const firstField = modal.querySelector('input, select, textarea, [data-modal-close]');
  setTimeout(() => firstField?.focus({ preventScroll: true }), 250);
}

export function closeModal({ restoreFocus = true } = {}) {
  if (!activeModal) return;
  activeModal.classList.remove('is-open');
  activeModal.setAttribute('aria-hidden', 'true');
  activeModal.removeEventListener('click', onBackdropClick);
  document.removeEventListener('keydown', onKeydown);
  document.body.classList.remove('is-locked');
  activeModal = null;
  if (restoreFocus) lastFocused?.focus?.({ preventScroll: true });
}

export function initModals() {
  // Слухачі на всі кнопки з data-modal-open (хедер, hero, контакт, футер)
  document.querySelectorAll('[data-modal-open]').forEach(button => {
    button.addEventListener('click', () => {
      openModal(button.dataset.modalOpen, { service: button.dataset.service });
    });
  });

  // Хрестики
  document.querySelectorAll('[data-modal-close]').forEach(button => {
    button.addEventListener('click', () => closeModal());
  });
}
