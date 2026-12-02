// Фіксований хедер: після скролу стає напівпрозорим зі «скляним» розмиттям.
// + мобільне бургер-меню.

export function initHeader() {
  const header = document.querySelector('[data-header]');
  const burger = document.querySelector('[data-burger]');
  const nav = document.querySelector('[data-nav]');
  if (!header) return;

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const closeMenu = () => {
    header.classList.remove('is-menu-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Otwórz menu');
    document.body.classList.remove('is-locked');
  };

  burger.addEventListener('click', () => {
    const isOpen = header.classList.toggle('is-menu-open');
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Zamknij menu' : 'Otwórz menu');
    document.body.classList.toggle('is-locked', isOpen);
  });

  // Делегування: клік по будь-якому посиланню/кнопці в меню закриває його.
  nav.addEventListener('click', event => {
    if (event.target.closest('a, button')) closeMenu();
  });

  window.matchMedia('(min-width: 1024px)').addEventListener('change', e => {
    if (e.matches) closeMenu();
  });
}
