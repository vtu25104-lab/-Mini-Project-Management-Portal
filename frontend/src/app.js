import { renderDashboard } from './pages/dashboard.js';
import { renderAddTaskPage } from './pages/addTask.js';

const app = document.getElementById('app');
const themeToggle = document.getElementById('themeToggle');

function applySavedTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.classList.toggle('dark-mode', savedTheme === 'dark');
  themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
}

function updateActiveLink(route) {
  document.querySelectorAll('.nav-link').forEach((link) => link.classList.remove('active'));
  const activeLink = route === '#/add'
    ? document.querySelector('[data-link="add"]')
    : document.querySelector('[data-link="dashboard"]');
  activeLink?.classList.add('active');
}

function router() {
  const route = window.location.hash || '#/';
  updateActiveLink(route);

  if (route === '#/add') {
    renderAddTaskPage(app);
    return;
  }

  renderDashboard(app);
}

applySavedTheme();
themeToggle.addEventListener('click', toggleTheme);
window.addEventListener('hashchange', router);
window.addEventListener('load', router);
