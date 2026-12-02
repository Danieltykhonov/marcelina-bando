# M. Bando Aesthetic — Marcelina Bańdo

Сайт-портфоліо для косметологині (медицина естетична, Kraków). Послуги, ціни й адреса взяті з її профілю Booksy. Vite + чистий JavaScript.

**Бібліотеки:** Swiper (hero-слайдер), AOS (анімації при скролі), iziToast (повідомлення), Web3Forms (відправка листів без бекенду).

## Запуск

```bash
npm install
npm run dev      # локальний сервер
npm run build    # збірка в папку dist
```

## Структура

```
index.html               — уся розмітка (секції 1–9 + 3 модалки)
src/main.js              — точка входу: імпорти й порядок ініціалізації
src/css/styles.css       — стилі (змінні кольорів і шрифтів на початку)
src/js/config.js         — ⭐ ДАНІ ВЛАСНИЦІ: телефон, email, адреса, фото, ключ форми
src/js/services-data.js  — масив послуг (додай об'єкт → з'явиться нова картка)
src/js/services.js       — рендер карток + ДЕЛЕГУВАННЯ кліку «Zarezerwuj»
src/js/hero.js           — масив банерів + Swiper
src/js/modal.js          — відкриття/закриття модалок (Escape, бекдроп, хрестик)
src/js/forms.js          — валідація і відправка форм
src/js/api.js            — запит до Web3Forms
src/js/toast.js          — iziToast у стилі сайту
src/js/certificates.js   — збільшення сертифіката в модалці (делегування)
src/js/header.js         — прозорий хедер при скролі + бургер-меню
src/js/contacts.js       — підставляє контакти та карту з config.js
public/certs/            — сертифікати (зараз ЗРАЗКИ — заміни на скани)
```

## Що замінити перед публікацією

1. `src/js/config.js` — реальні телефон і email (адреса вже з Booksy).
2. `public/certs/cert-1…4.svg` — фото справжніх сертифікатів (можна .jpg, тоді зміни шляхи в `index.html`).
3. `index.html`, секція «O mnie» — текст про Марцеліну (узгодь з нею). Цифри 5,0 / 13 опінії — з Booksy, оновлюй їх.
4. `src/js/hero.js` — банери (Konsultacja, Sisthaema, Neauvia — з Booksy; міняй під актуальні акції).
   Ціни в `services-data.js` — базові з Booksy, перевіряй, коли вони змінюються.
5. Фото — зараз з Unsplash; краще скачати в `src/img` або взяти фото Марцеліни.

## Відправка повідомлень на email

1. Зайди на https://web3forms.com, введи email власниці → отримаєш Access Key.
2. Скопіюй `.env.example` як `.env` і встав ключ: `VITE_WEB3FORMS_KEY=твій_ключ`.
3. Перезапусти `npm run dev`. Без ключа форми працюють у демо-режимі (тост «Tryb demo»).

## Деплой на GitHub Pages

`vite.config.js` має `base: './'`, тож папку `dist` можна викласти на GitHub Pages
(наприклад, через GitHub Actions або пакет `gh-pages`).
