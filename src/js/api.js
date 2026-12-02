import { WEB3FORMS_KEY, OWNER } from './config.js';

const ENDPOINT = 'https://api.web3forms.com/submit';

// Відправка листа власниці через Web3Forms (без бекенду).
// Якщо ключа ще нема — демо-режим: імітуємо успішну відправку.
export async function sendMessage(subject, fields) {
  if (!WEB3FORMS_KEY) {
    console.info('[demo] Brak VITE_WEB3FORMS_KEY — wiadomość nie została wysłana:', subject, fields);
    await new Promise(resolve => setTimeout(resolve, 900));
    return { success: true, demo: true };
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `${subject} — ${OWNER.name}`,
      from_name: 'Strona M. Bando Aesthetic',
      ...fields,
    }),
  });

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || `HTTP ${response.status}`);
  }
  return result;
}
