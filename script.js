// Mobile nav toggle
const toggle = document.querySelector('[data-toggle]');
const nav = document.querySelector('[data-nav]');
if (toggle && nav){
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // close when clicking a link
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded','false');
  }));
}
