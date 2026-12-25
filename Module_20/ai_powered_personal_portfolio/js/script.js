// Theme toggle (light/dark) with localStorage persistence
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle.querySelector('.theme-label');
const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

const getActiveTheme = () => {
  if (root.dataset.theme === 'light' || root.dataset.theme === 'dark') {
    return root.dataset.theme;
  }
  return darkMedia.matches ? 'dark' : 'light';
};

const syncThemeButton = theme => {
  const next = theme === 'dark' ? 'light' : 'dark';
  themeLabel.textContent = next === 'dark' ? 'Dark' : 'Light';
  themeToggle.setAttribute('aria-label', `Switch to ${next} mode`);
};

syncThemeButton(getActiveTheme());

themeToggle.addEventListener('click', () => {
  const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch (e) {}
  syncThemeButton(next);
});

darkMedia.addEventListener('change', () => {
  if (!root.dataset.theme) {
    syncThemeButton(getActiveTheme());
  }
});

// Mobile menu
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const setMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

// Build skill bars from data-level
document.querySelectorAll('[data-level]').forEach(skill => {
  const level = skill.dataset.level;
  skill.insertAdjacentHTML('beforeend', `<span class="bar" aria-hidden="true"><i style="width:${level}%"></i></span>`);
});

// Contact form: opens the visitor's email app (no server needed)
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
  const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`);
  location.href = `mailto:kawsar117@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('status').textContent =
    'Press send in your email app. If nothing opened, write to kawsar117@gmail.com.';
});

document.getElementById('year').textContent = new Date().getFullYear();
