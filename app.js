const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');
function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  links.classList.remove('is-open');
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  links.classList.toggle('is-open', open);
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
const desktop = window.matchMedia('(min-width: 850px)');
desktop.addEventListener('change', event => { if (event.matches) closeMenu(); });
const copy = document.querySelector('.copy-email');
copy.addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    copy.textContent = 'Email copied';
    status.textContent = 'Email address copied to your clipboard.';
    window.setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
  } catch {
    copy.textContent = 'Select the email above';
    status.textContent = 'Copying is unavailable. Select the displayed email address or use the email link.';
  }
});
const sections = [...document.querySelectorAll('main section[id]')].filter(section => ['work', 'experience', 'stack', 'contact'].includes(section.id));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.querySelectorAll('a').forEach(link => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-12% 0px -55% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}
document.querySelector('#year').textContent = String(new Date().getFullYear());
