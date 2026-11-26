// main.js — hash router. One job: show the page the link names, mark the
// active nav item, and mount the page's controls. No network, no storage.
import { homeView, indicatorsView, populationView, economyView, provincesView, dataView } from './views.js';

const ROUTES = {
  '/': homeView,
  '/indicators': indicatorsView,
  '/population': populationView,
  '/economy': economyView,
  '/provinces': provincesView,
  '/data': dataView,
};

const TITLES = {
  '/': 'Indonesia in numbers',
  '/indicators': 'All indicators',
  '/population': 'Population',
  '/economy': 'Economy',
  '/provinces': 'Provinces',
  '/data': 'Data & sources',
};

function route() {
  const path = location.hash.replace(/^#/, '') || '/';
  const view = ROUTES[path] || homeView;
  const main = document.getElementById('main');
  main.innerHTML = view.render();
  if (view.mount) view.mount(main);
  document.querySelectorAll('nav a').forEach((a) => {
    a.setAttribute('aria-current', a.getAttribute('href') === `#${path}` ? 'page' : 'false');
  });
  document.title = `${TITLES[path] || 'Indonesia in numbers'} · NusaStat`;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
