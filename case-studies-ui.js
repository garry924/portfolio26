import { projects, trips, animalCare } from './case-studies.js';
import { initPreviews } from './previews.js';
import pixel from './design/visual-craft.webp';
import animal from './design/gaurdian.webp';
import earbud from './design/aura.webp';
import kitchen from './design/valueline.webp';

const base = import.meta.env.BASE_URL;
const covers = {
  pixelgame: pixel,
  gaurdian: animal,
  aura: earbud,
  valueline: kitchen,
  redthumb: base + 'portfolio26/red_thumb_landscape_16x9_(1).png',
};
const videos = { aura: 'portfolio26/aura-earbud.webm', valueline: 'portfolio26/valueline.webm' };
const external = 'target="_blank" rel="noopener noreferrer"';

const levels = [
  ['lowfi', 'Wireframe'],
  ['medium', 'Mid-fidelity'],
  ['final', 'Final design'],
];
const screens = { tripPlanner: trips, gaurdian: animalCare };
const study = document.querySelector('#study');
const home = document.querySelector('#home');
const dialog = document.querySelector('dialog');
const pageTitle = document.title;

function source(id, index, level = 'final') {
  const key = screens[id][index][1];
  return base + (id === 'gaurdian' ? `pawtracks/${level}/${key}.webp` : `upcoming-projects/${key}.png`);
}

function gallery(id, compact = false) {
  return `<div class="gallery ${compact ? 'compact' : ''}" data-gallery="${id}">
    ${screens[id]
      .map(
        ([title], i) => `
      <button data-index="${i}" aria-label="Enlarge ${title}">
        <img loading="lazy" src="${source(id, i)}" alt="">
        ${compact ? '' : `<span>${title}</span>`}
      </button>`,
      )
      .join('')}
  </div>`;
}

function preview(p, link) {
  const animated = ['gaurdian', 'aura', 'valueline'].includes(p.id);
  return `<div class="preview-frame">
    <a class="preview" href="${link}" aria-label="${p.name} case study">
      <img loading="lazy" src="${covers[p.id]}" alt="">
      ${animated ? `<video muted loop playsinline preload="none" aria-hidden="true"
        data-src="${base}${p.id}-card.webm"></video>` : ''}
    </a>
    ${animated ? `<button class="playback" data-name="${p.name}" aria-label="Play ${p.name} preview"></button>` : ''}
  </div>`;
}

function card(p) {
  const link = '#/' + p.slug;
  return `<article class="project">
    ${p.id === 'tripPlanner' ? gallery(p.id, true) : preview(p, link)}
    <a class="description" href="${link}">
      <h3>${p.name}</h3><p>${p.subtitle}</p><span class="tag">${p.tags[0]}</span>
    </a>
    <div class="actions">
      <button class="like" data-project="${p.id}" aria-label="Like ${p.name}" aria-pressed="false">${p.likes}</button>
      ${p.url ? `<a href="${p.url}" ${external}>View project</a>` : `<a href="${link}">View case study</a>`}
    </div>
  </article>`;
}

function compare(index) {
  const title = animalCare[index][0];
  return `<h3>${title} screen</h3>
    <div class="versions">${levels
      .map(
        ([level, label]) => `
      <button data-index="${index}" data-level="${level}">
        ${label}<img loading="lazy" src="${source('gaurdian', index, level)}" alt="${title}">
      </button>`,
      )
      .join('')}
    </div>`;
}

function media(p) {
  if (screens[p.id]) return gallery(p.id);
  if (videos[p.id])
    return `<video controls playsinline preload="none" poster="${covers[p.id]}" src="${base + videos[p.id]}" aria-label="${p.name} walkthrough"></video>`;
  return `<img class="feature" src="${covers[p.id]}" alt="${p.name} — ${p.subtitle}">`;
}

function projectPage(p) {
  const care = p.id === 'gaurdian';
  const highlights = ['ai-care', 'community', 'report-animal'];
  return `<div class="crumb"><a href="#work">Projects</a> &nbsp; / &nbsp; ${p.name}</div>
    <div class="heading">
      <h1 tabindex="-1">${p.name}<span>.</span></h1>
      <div>${p.tags.map((label) => `<span class="tag">${label}</span>`).join('')}</div>
    </div>
    <p class="tagline">${p.tagline}</p>
    ${media(p)}
    <section class="story"><h2><small>01</small>Overview</h2><p>${p.overview}</p></section>
    <section class="story"><h2><small>02</small>The challenge</h2><p>${p.problem}</p></section>
    ${
      care
        ? `<section><h2><small>03</small>From wireframe to final</h2>
      <p>Choose a screen in the gallery above to compare its three design stages.</p>
      <div id="compare" data-gallery="gaurdian">${compare(2)}</div></section>`
        : ''
    }
    <section><h2><small>${care ? '04' : '03'}</small>Design decisions</h2>
      <div class="choices">${p.choices
        .map(
          ([title, desc], i) => `<div>
        ${care ? `<img loading="lazy" src="${base}portfolio26/key-highlights/${highlights[i]}.png" alt="">` : ''}
        <h3>${title}</h3><p>${desc}</p></div>`,
        )
        .join('')}
      </div>
    </section>
    <div class="end"><h2>${p.cta}<b>.</b></h2>
      ${p.url ? `<a class="pill" href="${p.url}" ${external}>View project</a>` : `<a class="pill back" href="#work">Back to work</a>`}
    </div>`;
}

const frame = dialog.querySelector('#screen');
const imageError = dialog.querySelector('.image-error');
frame.addEventListener('error', () => {
  frame.hidden = true;
  imageError.hidden = false;
});
imageError.querySelector('button').onclick = () => {
  dialog.querySelector('.close').focus();
  display();
};

let current, index, stage;
function display(step = 0) {
  const slides = screens[current];
  index = (index + step + slides.length) % slides.length;
  imageError.hidden = true;
  frame.hidden = false;
  frame.src = source(current, index, stage);
  frame.alt = slides[index][0];
  dialog.querySelector('#caption').textContent = `${frame.alt} · ${index + 1}/${slides.length}`;
  dialog
    .querySelectorAll('[data-stage]')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.stage === stage));
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-index]');
  if (!target) return;
  current = target.closest('[data-gallery]').dataset.gallery;
  index = Number(target.dataset.index);
  stage = target.dataset.level || 'final';
  dialog.querySelector('#stages').innerHTML =
    current === 'gaurdian'
      ? levels.map(([level, label]) => `<button data-stage="${level}">${label}</button>`).join('')
      : '';
  display();
  dialog.showModal();
});
dialog.addEventListener('click', (e) => {
  if (e.target === dialog || e.target.closest('.close')) dialog.close();
  if (e.target.dataset.stage) {
    stage = e.target.dataset.stage;
    display();
  }
});
dialog.querySelector('.controls button:first-child').onclick = () => display(-1);
dialog.querySelector('.controls button:last-child').onclick = () => display(1);
dialog.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') display(-1);
  if (e.key === 'ArrowRight') display(1);
};
dialog.onclose = () => {
  const panel = study.querySelector('#compare');
  if (current === 'gaurdian' && panel) {
    const focused = panel.contains(document.activeElement);
    panel.innerHTML = compare(index);
    if (focused) panel.querySelector(`[data-level="${stage}"]`).focus({ preventScroll: true });
  }
};

let previousFocus,
  previousY = 0;
function route() {
  if (dialog.open) dialog.close();
  const slug = location.hash.replace(/^#\/?/, '');
  const project = projects.find((p) => p.slug === slug || p.id === slug);
  const wasStudy = !study.hidden;
  if (project && !wasStudy) {
    previousFocus = home.contains(document.activeElement) ? document.activeElement : null;
    previousY = scrollY;
  }
  home.hidden = Boolean(project);
  study.hidden = !project;
  document.title = project ? project.name + ' — Girikshit Kumar' : pageTitle;
  study.innerHTML = project ? projectPage(project) : '';
  if (project) {
    scrollTo({ top: 0, behavior: 'instant' });
    study.querySelector('h1').focus({ preventScroll: true });
  } else if (wasStudy) {
    const target = ['main-content', 'work', 'expertise', 'contact'].includes(slug)
      ? document.getElementById(slug)
      : null;
    const back = !target || (slug === 'work' && previousFocus?.closest('.project'));
    if (back && previousFocus) {
      scrollTo({ top: previousY, behavior: 'instant' });
      previousFocus.focus({ preventScroll: true });
    } else (target || document.querySelector('#work')).scrollIntoView({ behavior: 'instant' });
    previousFocus = null;
  }
}

export function initPortfolio() {
  document.querySelector('#projects').innerHTML = projects.map(card).join('');
  history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', route);
  window.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      !dialog.open &&
      !study.hidden &&
      !document.querySelector('.menu[aria-expanded="true"]')
    ) {
      if (previousFocus) history.back();
      else location.hash = 'work';
    }
  });
  route();
  initPreviews(home, dialog);
}
