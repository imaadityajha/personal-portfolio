const themeToggle = document.getElementById('themeToggle');

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', 'Switch to ' + (isDark ? 'light' : 'dark') + ' mode');
  themeToggle.title = 'Switch to ' + (isDark ? 'light' : 'dark') + ' mode';
  themeToggle.querySelector('i').className = isDark ? 'ri-sun-line' : 'ri-moon-line';
  themeToggle.querySelector('span').textContent = isDark ? 'Light mode' : 'Dark mode';
}

const savedTheme = localStorage.getItem('portfolio-theme');
const initialTheme = savedTheme === 'light' || savedTheme === 'dark'
  ? savedTheme
  : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
setTheme(initialTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  localStorage.setItem('portfolio-theme', nextTheme);
});

document.querySelectorAll('[data-current-year]').forEach((year) => {
  year.textContent = new Date().getFullYear();
});
