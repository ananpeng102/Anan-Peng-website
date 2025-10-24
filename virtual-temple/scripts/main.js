// Shared minimal interactivity
function setActiveNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('a[data-nav]').forEach(a => {
    if (a.getAttribute('href').endsWith(path)) a.classList.add('active');
  });
}

function initHamburger() {
  const button = document.querySelector('[data-hamburger]');
  const nav = document.querySelector('.nav-links');
  if (!button || !nav) return;
  button.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initHamburger();
});
