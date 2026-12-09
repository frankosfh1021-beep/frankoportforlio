const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
const compactNav = matchMedia('(max-width: 900px)');

function updateMenu() {
  menu.hidden = !compactNav.matches;
  menu.setAttribute('aria-expanded', 'false');
}
updateMenu();
compactNav.addEventListener('change', updateMenu);
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
nav.addEventListener('click', event => {
  if (compactNav.matches && event.target.closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
  }
});

const view = document.querySelector('[data-filter-view]');
if (view) {
  const filters = view.querySelector('[data-filters]');
  const items = view.querySelectorAll('[data-tags]');
  const status = view.querySelector('[data-filter-status]');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const selected = event.target.closest('[data-filter]');
    if (!selected) return;

    for (const button of filters.querySelectorAll('[data-filter]')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    let visible = 0;
    for (const item of items) {
      item.hidden = selected.dataset.filter !== 'all' && !item.dataset.tags.split(' ').includes(selected.dataset.filter);
      if (!item.hidden) visible += 1;
    }
    for (const year of view.querySelectorAll('[data-year]')) {
      year.hidden = !year.querySelector('[data-tags]:not([hidden])');
      view.querySelector(`[data-year-link="${year.dataset.year}"]`).parentElement.hidden = year.hidden;
    }
    status.textContent = `${visible} ${visible === 1 ? 'item' : 'items'} shown`;
  });
}

const demo = document.querySelector('.gesture-demo');
if (demo) {
  demo.addEventListener('click', event => {
    const selected = event.target.closest('[data-led]');
    if (!selected) return;
    demo.dataset.state = selected.dataset.led;
    for (const button of demo.querySelectorAll('[data-led]')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    demo.querySelector('[role="status"]').textContent = selected.dataset.led === 'on' ? 'LED on' : 'LED off';
  });
}

// Preserve bookmarks to sections and projects from the single-page site.
if (document.body.dataset.page === 'home' && location.hash) {
  const routes = {
    projects: 'projects/index.html',
    service: 'service/index.html',
    academics: 'academics/index.html',
    arts: 'arts/index.html',
    about: 'about/index.html',
    contact: 'contact/index.html',
    boat: 'projects/water-quality-boat/index.html',
    hand: 'projects/hand-tracking/index.html',
    teaching: 'service/volunteer-teaching/index.html',
    amplifier: 'projects/tube-amplifier/index.html',
    driving: 'projects/ai-self-driving/index.html',
    pose: 'projects/sit-up-detection/index.html',
  };
  const destination = routes[location.hash.slice(1)];
  if (typeof destination === 'string') location.replace(destination);
}
