const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// money is an estimate, so it is never shown to the last euro
const round = n => n >= 10000 ? Math.round(n / 500) * 500 : n >= 1000 ? Math.round(n / 50) * 50 : n >= 100 ? Math.round(n / 10) * 10 : Math.round(n);
const num = n => Math.round(n).toLocaleString('en-US');
const euro = n => '€' + num(n);
const short = n => n >= 1e6 ? +(n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : num(n);
const LANG = { ru: 'Russian', en: 'English', none: 'No words' };

/* what she chose and ticked, kept in this browser only */
const KEY = 'press-record';
let mine = { niches: [], done: [] };
try {
  const raw = JSON.parse(localStorage.getItem(KEY)) || {};
  mine = { niches: [].concat(raw.niches || []).filter(id => NICHES.some(n => n.id === id)), done: [].concat(raw.done || []).filter(d => typeof d === 'string') };
} catch { /* nothing saved yet */ }
const listeners = [];
const save = next => {
  mine = next;
  try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch { /* private window: choices last until the tab closes */ }
  listeners.forEach(f => f());
};
const flip = (list, id) => save({ ...mine, [list]: mine[list].includes(id) ? mine[list].filter(x => x !== id) : [...mine[list], id] });

const copy = async (text, btn) => {
  const old = btn.dataset.label || (btn.dataset.label = btn.textContent);
  try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; } catch { btn.textContent = 'Select the text and copy it by hand'; }
  setTimeout(() => { btn.textContent = old; }, 2200);
};

/* drawings start when she reaches them */
const onSeen = new IntersectionObserver(list => list.filter(x => x.isIntersecting).forEach(x => {
  onSeen.unobserve(x.target);
  x.target.classList.add('seen');
  x.target.dispatchEvent(new Event('seen'));
}), { threshold: .25 });
const watch = root => $$('.draw', root).forEach(el => { if (calm.matches) { el.classList.add('seen'); el.dispatchEvent(new Event('seen')); } else onSeen.observe(el); });

/* clips play only while they are on the screen */
const onView = new IntersectionObserver(list => list.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting || calm.matches) {
    v.pause();
    if (!v.isConnected) { onView.unobserve(v); v.removeAttribute('src'); v.load(); } // the page was drawn again: give the memory back
    return;
  }
  if (!v.getAttribute('src')) v.src = v.dataset.src;
  v.play().catch(() => { /* the still picture stays */ });
}), { rootMargin: '80px' });
const playAll = root => $$('video', root).forEach(v => onView.observe(v));

const media = ([kind, name, bg]) => kind === 'v' ? `<video muted loop playsinline preload="none" poster="img/clip/${name}.webp" data-src="img/clip/${name}.mp4" aria-hidden="true"></video>`
  : kind === 'p' ? `<img class="zoom" src="img/photo/${name}.webp" alt="" loading="lazy">`
  : `<img class="zoom marble" style="background:${bg}" src="img/shot/${name}.webp" alt="" loading="lazy">`;
