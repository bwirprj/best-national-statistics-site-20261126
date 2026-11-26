// Nusa Angka - one job: route hash links to pages and handle the on-page controls.
// Hash routes keep every section linkable in plain static files.

import { site } from './data.js';
import { overview, population, economy, education, health, sources, missing } from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('[data-route]'));

const state = {
  populationMode: 'total',
  populationTable: false,
  economyMode: 'gdp',
  economyTable: false,
  educationTable: false,
  healthTable: false,
};

const routes = {
  '/': { view: overview, title: 'Overview' },
  '/population': { view: population, title: 'Population' },
  '/economy': { view: economy, title: 'Economy' },
  '/education': { view: education, title: 'Education' },
  '/health': { view: health, title: 'Health' },
  '/sources': { view: sources, title: 'Sources and method' },
};

const tableKeys = {
  'population-table': 'populationTable',
  'economy-table': 'economyTable',
  'schooling-table': 'educationTable',
  'life-table': 'healthTable',
};

function routePath() {
  const raw = location.hash.slice(1) || '/';
  return raw.split('?')[0].replace(/\/$/, '') || '/';
}

function markNavigation(path) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${path}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function render(keepPosition = false) {
  const position = window.scrollY;
  const path = routePath();
  const route = routes[path];
  window.__shotReady = false;
  app.innerHTML = route ? route.view(state) : missing();
  document.title = `${route ? route.title : 'Page not found'} | ${site.name}`;
  markNavigation(path);
  window.scrollTo(0, keepPosition ? position : 0);
  window.__shotReady = true;
}

document.addEventListener('click', (event) => {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const action = control.dataset.action;
  if (action === 'population-mode') state.populationMode = control.dataset.mode;
  else if (action === 'economy-mode') state.economyMode = control.dataset.mode;
  else if (action === 'toggle-table') {
    const key = tableKeys[control.dataset.target];
    if (key) state[key] = !state[key];
  } else return;
  render(true);
});

window.addEventListener('hashchange', () => render());
render();
