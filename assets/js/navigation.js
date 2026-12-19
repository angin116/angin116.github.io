/* Responsive navigation without jQuery. GPL-2.0-or-later. */
(() => {
  const menu = document.querySelector('#nav-menu');
  const button = document.querySelector('.menu-toggle');
  if (!menu || !button) return;
  button.hidden = false;
  const setOpen = (open) => {
    menu.classList.toggle('toggled-on', open);
    button.classList.toggle('toggled-on', open);
    button.setAttribute('aria-expanded', String(open));
  };
  setOpen(false);
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
})();
