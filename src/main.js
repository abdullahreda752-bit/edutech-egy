const root = document.documentElement;
const far = document.querySelector('.stage-far');
const mid = document.querySelector('.stage-mid');
const near = document.querySelector('.stage-near');
const topbar = document.querySelector('.topbar');
const progress = document.querySelector('.scroll-progress span');
const chapters = [...document.querySelectorAll('.chapter')];
const motionToggle = document.querySelector('.motion-toggle');
const reducedBySystem = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduced = reducedBySystem.matches || new URLSearchParams(location.search).has('reducedMotion');
let pointerX = 0;
let pointerY = 0;
let lastY = window.scrollY;
let ticking = false;

function clamp(value, min = 0, max = 1) { return Math.min(max, Math.max(min, value)); }
function ease(value) { return value * value * (3 - 2 * value); }
function lerp(a, b, t) { return a + (b - a) * t; }
function getSceneProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max <= 0 ? 0 : clamp(window.scrollY / max);
}
function updateStage() {
  const pageProgress = getSceneProgress();
  const activeIndex = Math.min(chapters.length - 1, Math.floor(pageProgress * chapters.length));
  const activeChapter = chapters[activeIndex];
  const local = activeChapter ? clamp((window.scrollY - activeChapter.offsetTop) / Math.max(1, activeChapter.offsetHeight - window.innerHeight)) : 0;
  const sceneIndex = Number(activeChapter?.dataset.scene || 0);
  const sceneMix = ease(clamp(local * 1.35));
  const t = reduced ? 0 : sceneMix;
  const farScale = lerp(1.06, 1.14, t);
  const midScale = lerp(1.0, 1.22, t);
  const nearScale = lerp(1.0, 1.48, t);
  const px = reduced || matchMedia('(pointer: coarse)').matches ? 0 : pointerX;
  const py = reduced || matchMedia('(pointer: coarse)').matches ? 0 : pointerY;
  const planeX = px * .012;
  const planeY = py * .009;
  const sceneOpacity = sceneIndex === 0 ? 1 : 0;
  far.style.opacity = String(lerp(sceneOpacity, sceneIndex === 0 ? 1 : .18, .12));
  far.style.transform = `translate3d(${planeX * -100}px,${planeY * -60}px,0) scale(${farScale})`;
  mid.style.opacity = sceneIndex === 0 ? String(.05 + sceneMix * .13) : String(.18 + sceneMix * .7);
  mid.style.backgroundImage = sceneIndex === 1 ? "url('/assets/scene2.png')" : "url('/assets/scene3.png')";
  mid.style.transform = `translate3d(${planeX * 100}px,${planeY * 70}px,0) scale(${midScale})`;
  near.style.opacity = sceneIndex === 0 ? String(.24 + sceneMix * .12) : String(.35 + sceneMix * .4);
  near.style.transform = `translate3d(${planeX * 230}px,${planeY * 120}px,0) scale(${nearScale})`;
  progress.style.width = `${pageProgress * 100}%`;
  const scrollingDown = window.scrollY > lastY;
  topbar.classList.toggle('is-hidden', scrollingDown && window.scrollY > 120 && !reduced);
  lastY = window.scrollY;
  document.querySelector('.chapter-index b').textContent = String(activeIndex + 1).padStart(2, '0');
  ticking = false;
}
function requestUpdate() { if (!ticking) { requestAnimationFrame(updateStage); ticking = true; } }
function updatePointer(event) {
  if (reduced || matchMedia('(pointer: coarse)').matches) return;
  pointerX = (event.clientX / window.innerWidth - .5) * 2;
  pointerY = (event.clientY / window.innerHeight - .5) * 2;
  requestUpdate();
}
window.addEventListener('scroll', requestUpdate, { passive: true });
window.addEventListener('resize', requestUpdate, { passive: true });
window.addEventListener('pointermove', updatePointer, { passive: true });
reducedBySystem.addEventListener?.('change', event => { reduced = event.matches; requestUpdate(); });

motionToggle.addEventListener('click', () => {
  reduced = !reduced;
  motionToggle.setAttribute('aria-pressed', String(reduced));
  motionToggle.classList.toggle('is-on', reduced);
  motionToggle.querySelector('span').style.background = reduced ? '#ffc275' : '';
  requestUpdate();
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  });
});

const params = new URLSearchParams(location.search);
if (params.has('p')) {
  const forced = clamp(Number(params.get('p')) || 0);
  const applyForcedProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, max * forced);
    requestUpdate();
  };
  window.addEventListener('load', applyForcedProgress, { once: true });
  setTimeout(applyForcedProgress, 80);
}
requestUpdate();

const tiltCards = [...document.querySelectorAll('.feature-card,.platform-card,.announcement-card,.focus-grid article,.tasks-grid article,.admin-card,.about-facts article,.app-detail-panel')];
tiltCards.forEach(card => {
  card.classList.add('tilt-card');
  card.addEventListener('pointermove', event => {
    if (reduced || matchMedia('(pointer: coarse)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--tilt-x', `${(x - .5) * 5}deg`);
    card.style.setProperty('--tilt-y', `${(y - .5) * -5}deg`);
    card.style.setProperty('--glow-x', `${x * 100}%`);
    card.style.setProperty('--glow-y', `${y * 100}%`);
  }, { passive: true });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
    card.style.setProperty('--glow-x', '50%');
    card.style.setProperty('--glow-y', '50%');
  }, { passive: true });
});
