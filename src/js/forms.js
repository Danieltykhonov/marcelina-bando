import { sendMessage } from './api.js';
import { closeModal } from './modal.js';
import { toast } from './toast.js';
import { services } from './services-data.js';

const SUBJECTS = {
  booking: 'Nowa rezerwacja ze strony',
  contact: 'Nowa wiadomość ze strony',
};

// Перевірка полів + підсвітка помилок
function validate(form) {
  let firstInvalid = null;
  form.querySelectorAll('[required]').forEach(field => {
    const valid = field.type === 'checkbox' ? field.checked : field.checkValidity() && field.value.trim() !== '';
    field.closest('.field, .check')?.classList.toggle('is-invalid', !valid);
    if (!valid && !firstInvalid) firstInvalid = field;
  });
  firstInvalid?.focus();
  return !firstInvalid;
}

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const type = form.dataset.form;

  if (!validate(form)) {
    toast.error('Uzupełnij formularz', 'Sprawdź zaznaczone pola i spróbuj ponownie.');
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  delete data.consent;
  if (data.service) {
    data.service = services.find(s => s.id === data.service)?.title ?? data.service;
  }

  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  button.classList.add('is-loading');

  try {
    const result = await sendMessage(SUBJECTS[type], data);
    form.reset();
    closeModal();
    toast.success(
      'Dziękuję!',
      type === 'booking'
        ? 'Zgłoszenie dotarło. Skontaktuję się, aby potwierdzić termin.'
        : 'Wiadomość została wysłana. Odpiszę najszybciej, jak to możliwe.'
    );
    if (result.demo) toast.info('Tryb demo', 'Dodaj klucz Web3Forms w .env, aby wiadomości trafiały na e-mail.');
  } catch (error) {
    console.error(error);
    toast.error('Coś poszło nie tak', 'Nie udało się wysłać. Spróbuj ponownie lub zadzwoń.');
  } finally {
    button.disabled = false;
    button.classList.remove('is-loading');
  }
}

export function initForms() {
  document.querySelectorAll('[data-form]').forEach(form => {
    form.addEventListener('submit', handleSubmit);
    // знімаємо червону підсвітку, коли користувач виправляє поле
    form.addEventListener('input', e => e.target.closest('.field, .check')?.classList.remove('is-invalid'));
    form.addEventListener('change', e => e.target.closest('.field, .check')?.classList.remove('is-invalid'));
  });
}
