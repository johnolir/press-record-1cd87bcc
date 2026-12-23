/* menu, pages, and the light on the first screen */
const PAGES = [['start', 'Start', 'sky', 1], ['you', 'You', 'white', .8], ['niches', 'Ideas', 'pink', 1.35], ['where', 'Where', 'white', 1.15], ['film', 'Film', 'sky', .9], ['edit', 'Edit', 'white', .9], ['money', 'Money', 'lemon', 1.3], ['plan', 'Plan', 'red', .95]];
const nav = $('.timeline');
nav.innerHTML = PAGES.map(([id, name, c, w]) => `<a href="#${id}" class="${c}" style="--w:${w};--c:var(--${c})">${name}</a>`).join('') + '<i class="playhead"></i>';
const head = $('.playhead');
let now = 'start';
const RENDER = { niches: showNiches, where: drawWhere, you: drawYou, film: showFilm, edit: showEdit, money: showMoney, plan: showPlan };
const rendered = new Set(['start']), places = {};

const playheadMove = () => {
  const clip = $('[aria-current]', nav), far = document.documentElement.scrollHeight - innerHeight;
  if (clip) head.style.transform = `translateX(${clip.offsetLeft + clip.offsetWidth * (far > 4 ? clamp(scrollY / far, 0, 1) : 0) - 1}px)`;
};

function show(hash, first) {
  const [, id, sub] = hash.match(/^#?(\w+)(?:\/(\w+))?$/) || [], niche = id === 'n' && byId(sub);
  const page = niche ? 'niche' : PAGES.some(p => p[0] === id) ? id : 'start', tab = niche ? 'niches' : page;
  const again = history.state === 1, from = places.here || ''; // again: the back or forward button, or a reload
  if (!again) { places[from] = scrollY; history.replaceState(1, ''); }
  places.here = hash;
  $$('.view').forEach(v => { v.hidden = v.id !== page; if (v.hidden) $$('video', v).forEach(x => x.pause()); });
  if (niche) showNiche(sub);
  else if (page === 'niches' || !rendered.has(page)) { RENDER[page]?.(); rendered.add(page); watch($('#' + page)); }
  const back = page === 'niches' && now === 'niche';
  now = page;
  $$('a', nav).forEach(a => a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = (niche ? niche.t : PAGES.find(p => p[0] === tab)[1]) + ', Press record';
  if (!first) {
    if (!again || hash in places) scrollTo({ top: again || back ? places[hash] || 0 : 0, behavior: 'instant' }); // no place known after a reload: the browser puts it back itself
    const h = back && $(`.tile[href="${from}"]`) || $('h1', $('#' + page));
    if (h.matches('h1')) h.tabIndex = -1;
    h.focus({ preventScroll: true });
  }
  playheadMove();
}

/* the picture you tap grows into the page */
addEventListener('hashchange', () => {
  const id = location.hash.slice(3), from = $(`#niches .frame[data-id="${id}"]`);
  if (!document.startViewTransition || calm.matches || !location.hash.startsWith('#n/') || !from || now !== 'niches') return show(location.hash);
  from.style.viewTransitionName = 'pic';
  document.startViewTransition(() => { from.style.viewTransitionName = ''; show(location.hash); const f = $('.niche-pic .frame'); if (f) f.style.viewTransitionName = 'pic'; })
    .finished.finally(() => { const f = $('.niche-pic .frame'); if (f) f.style.viewTransitionName = ''; });
});
addEventListener('scroll', playheadMove, { passive: true });
new ResizeObserver(playheadMove).observe(document.body);

/* first screen: the window goes around her once and the room gets bright. After that the light follows the mouse */
(async () => {
  const hero = $('.hero'), light = new Relight($('.hero-statue')), REST = .08;
  let aim = REST, turn = REST, busy = false;
  const paintAt = (t, dark) => { light.draw(t, dark); hero.style.setProperty('--dark', dark.toFixed(3)); };
  const follow = () => { turn += (aim - turn) * .12; paintAt(turn, 0); if (Math.abs(aim - turn) > .001 && now === 'start') requestAnimationFrame(follow); else busy = false; };
  const to = t => { aim = t; if (!busy) { busy = true; requestAnimationFrame(follow); } };
  // she may open an idea first: the light waits until she comes to Start
  if (!/^(#start)?$/.test(location.hash)) await new Promise(ok => new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); ok(); } }).observe(hero));
  let seen = false; try { seen = sessionStorage.getItem('lit'); sessionStorage.setItem('lit', '1'); } catch { /* then it plays every time */ }
  const intro = !calm.matches && !seen && now === 'start';
  if (intro) hero.style.setProperty('--dark', 1);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await Promise.race([Promise.all([light.load('on'), intro && light.load('off', 13)]), wait(4000)]);
  if (intro) {
    busy = true;
    const t0 = performance.now(), long = 1900;
    await new Promise(done => (function step(t) {
      const p = clamp((t - t0) / long, 0, 1), e = 1 - (1 - p) ** 3;
      paintAt(.5 + (REST - .5) * e, clamp(1.35 - e * 1.6, 0, 1));
      if (p < 1) requestAnimationFrame(step); else done();
    })(t0));
    busy = false; turn = REST;
  }
  paintAt(REST, 0);
  light.load('on').then(() => { light.last = ''; paintAt(turn, 0); }); // slow internet: she appears when her pictures are here
  if (calm.matches) return;
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5; to(x * .56); });
  hero.addEventListener('pointerleave', () => to(REST));
})();
$('.shutter').addEventListener('click', () => $('#how').scrollIntoView());
smear($('#smear-start'), { glide: 10000 });
watch($('#start'));
show(location.hash, true);
