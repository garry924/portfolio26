import { initPortfolio } from './case-studies-ui.js';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('focusin', (e) => {
  if (nav.classList.contains('open') && e.target !== menu && !nav.contains(e.target)) toggleMenu(false);
});
matchMedia('(max-width: 800px)').addEventListener('change', () => toggleMenu(false));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    e.stopPropagation();
    toggleMenu(false);
    menu.focus();
  }
});

// Only run at initial load. Returning from a case study never remounts the intro.
function entrance() {
  if (motion.matches || location.hash || scrollY) return;
  const ease = 'cubic-bezier(.21,.82,.23,1)';
  const tracks = [
    ['.intro h1', 'translateY(14px)', 0.16],
    ['.portrait', 'scale(.88)', 0.04],
    ['.portrait img', 'translateY(6%) scale(1.18)', 1],
    ['.bio', 'translateY(21px)', 0],
    ['.explore', 'translateY(28px)', 0],
  ];
  for (const [selector, transform, opacity] of tracks) {
    document.querySelector(selector).animate(
      [
        { transform, opacity },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 820, easing: ease },
    );
  }
}

const GOOGLE_SHEET_API_URL =
  'https://script.google.com/macros/s/AKfycbwYvLGB-mOJtvm5Ed2Zxi8PjR2EWzoCe_6lLYJOJYTBxAEO9SPWrg_Y54n55_ejdvunxg/exec';

function initLikes() {
  const updated = new Set();
  const read = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const save = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Session only */
    }
  };
  const buttons = document.querySelectorAll('.like');
  for (const button of buttons) {
    const id = button.dataset.project;
    const likedKey = 'portfolio_v2_liked_' + id;
    const countKey = 'portfolio_v2_likes_' + id;
    const saved = Number.parseInt(read(countKey), 10);
    if (saved >= 0) button.textContent = saved;
    button.setAttribute('aria-pressed', read(likedKey) === 'true');
    button.onclick = () => {
      const delta = button.getAttribute('aria-pressed') === 'true' ? -1 : 1;
      updated.add(id);
      button.setAttribute('aria-pressed', delta === 1);
      button.textContent = Math.max(0, Number(button.textContent) + delta);
      save(likedKey, delta === 1);
      save(countKey, button.textContent);
      const params = new URLSearchParams({ action: 'like', project: id, delta });
      fetch(GOOGLE_SHEET_API_URL + '?' + params, { mode: 'no-cors', keepalive: true }).catch(() => {});
    };
  }
  fetch(GOOGLE_SHEET_API_URL)
    .then((r) => r.json())
    .then(({ likes }) => {
      for (const button of buttons) {
        const id = button.dataset.project;
        const count = likes?.[id];
        if (!updated.has(id) && Number.isSafeInteger(count) && count >= 0) {
          button.textContent = count;
          save('portfolio_v2_likes_' + id, count);
        }
      }
    })
    .catch(() => {
      /* Retain the stored count when the sheet is offline. */
    });
}

const chart = document.querySelector('#chart');
const observer = new IntersectionObserver(
  async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const { default: Chart } = await import('chart.js/auto');
    await document.fonts.ready;
    new Chart(chart, {
      type: 'radar',
      data: {
        labels: [
          'UI/UX design',
          'Service design',
          'Python & AI',
          'Front-end',
          '3D & Blender',
          'Behavioral UX',
          'Systems',
        ],
        datasets: [
          {
            label: 'Proficiency',
            data: [90, 85, 75, 85, 90, 85, 90],
            backgroundColor: 'rgba(204,255,0,.36)',
            borderColor: '#111',
            borderWidth: 1.6,
            pointRadius: 2.2,
            pointHoverRadius: 5,
            pointBackgroundColor: '#111',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: 12 },
        animation: motion.matches ? false : { duration: 720, easing: 'easeOutQuart' },
        plugins: { legend: { display: false } },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: { stepSize: 20, display: false },
            grid: { color: '#deded6' },
            angleLines: { color: '#deded6' },
            pointLabels: {
              padding: 10,
              color: '#333',
              font: (ctx) => ({ family: 'Inter', size: ctx.chart.width < 360 ? 10 : 13 }),
            },
          },
        },
      },
    });
  },
  { rootMargin: '240px' },
);

initPortfolio();
entrance();
initLikes();
observer.observe(chart);
