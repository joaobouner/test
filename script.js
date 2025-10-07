const body = document.body;
const toggleButton = document.querySelector('.theme-toggle');
const navToggle = document.querySelector('.nav__toggle');
const navList = document.querySelector('.nav__list');
const currentYear = document.getElementById('ano-atual');

const prefersLight = window.matchMedia('(prefers-color-scheme: light)');
const storedTheme = localStorage.getItem('theme');

function setTheme(theme) {
  if (theme === 'claro') {
    body.setAttribute('data-theme', 'claro');
  } else {
    body.removeAttribute('data-theme');
  }
  localStorage.setItem('theme', theme);
}

function toggleTheme() {
  const isLight = body.getAttribute('data-theme') === 'claro';
  setTheme(isLight ? 'escuro' : 'claro');
}

if (toggleButton) {
  toggleButton.addEventListener('click', toggleTheme);
}

if (storedTheme) {
  setTheme(storedTheme);
} else if (prefersLight.matches) {
  setTheme('claro');
}

prefersLight.addEventListener('change', (event) => {
  setTheme(event.matches ? 'claro' : 'escuro');
});

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (navToggle && navList) {
  function closeMenu() {
    navList.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu');
  }

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.setAttribute('aria-expanded', String(!expanded));
    navToggle.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
  });

  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        closeMenu();
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      navList.removeAttribute('aria-expanded');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menu');
    }
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.section, .project-card, .timeline__item').forEach((element) => {
  element.classList.add('is-hidden');
  observer.observe(element);
});
