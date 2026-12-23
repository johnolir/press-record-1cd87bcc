/* the feed of 22 ideas, and the page of each idea */
const heart = on => `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 20.5C5 15 2.5 11.500 2.500 8.200 2.500 5.300 4.700 3.500 7 3.500c2 0 3.900 1.200 5 3.200 1.100-2 3-3.200 5-3.200 2.300 0 4.500 1.800 4.500 4.700 0 3.300-2.500 6.800-9.500 12.300Z" fill="${on ? '#de2c0a' : '#4b0f1e99'}" stroke="${on ? '#de2c0a' : '#fff'}" stroke-width="2"/></svg>`;
const byId = id => NICHES.find(n => n.id === id);
const langs = n => n.lang.map(l => LANG[l]).join(', ').replace(/, ([^,]*)$/, ' or $1');
const noFace = n => /^No|^Not|Lips and eyes|^Hands|from the neck/.test(n.face);
const FILTERS = {
  all: ['All 22', () => true], none: ['No words', n => n.lang.includes('none')], ru: ['In Russian', n => n.lang.includes('ru')], en: ['In English', n => n.lang.includes('en')],
  face: ['Without your face', noFace], long: ['Long, for YouTube', n => n.long], mine: ['Kept', n => mine.niches.includes(n.id)],
};
let filter = 'all';

const tile = n => `<li><a class="tile" href="#n/${n.id}"><span class="frame" data-id="${n.id}">${media(n.pic)}<span class="over">${words(n.over, n)}</span></span><b>${n.t}</b><span>${langs(n)}</span></a>
  <button class="keep" data-keep="${n.id}" aria-pressed="${mine.niches.includes(n.id)}" aria-label="Keep: ${n.t}">${heart(mine.niches.includes(n.id))}</button></li>`;

function showNiches() {
  const root = $('#niches'), list = NICHES.filter(FILTERS[filter][1]);
  root.innerHTML = `<div class="band pink top"><h1>22 things to be known for</h1>
    <p class="lead">Every picture is one idea for a page. The sentence on it is a first line you could really use. Tap a picture: you get how it works, every shot, and who pays.</p>
    <div class="filters" role="group" aria-label="Show">${Object.entries(FILTERS).map(([k, [name]]) => `<button aria-pressed="${k === filter}" data-filter="${k}">${name}${k === 'mine' ? ` (${mine.niches.length})` : ''}</button>`).join('')}</div>
    <ul class="feed">${list.map(tile).join('')}</ul>${list.length ? '' : '<p class="lead">Nothing here yet. Tap the heart on an idea and it stays on this list.</p>'}</div>
    <div class="band white"><h2>Three I would start with</h2><ol class="three">${NICHES.filter(n => n.top).sort((a, b) => a.top - b.top).map(n => `<li><a href="#n/${n.id}">${n.t}</a><p>${{
      says: 'You already do the makeup, nobody has to hear your voice, and on YouTube almost nobody makes it in Russian.',
      cold: 'You tested it once with “hi giiirl” and it got 2,300 views on a page with 237 followers. Pages like this are also growing fast in English right now.',
      client: 'Your three best reels are this. It brings clients and followers at the same time.',
    }[n.id]}</p></li>`).join('')}</ol>
    <p class="lead">Take one of them for the first 30 days. Later all three can live on the same page: the look, the cold sentence, and once a week another person in your chair. Keep the same light and it still looks like one page.</p></div>`;
  playAll(root);
}

/* where a shot is not her face, show the thing or the place */
const PLACE = { cheap: 'lipstick', strange: 'lipstick', perfume: 'photo/perfume', luxury: 'photo/luxury', texture: 'photo/smear', posture: 'photo/heels', bulgaria: 'photo/bulgaria', seoul: 'photo/seoul', trips: 'photo/lighthouse' };
const still = (n, what) => {
  if (what !== 'thing' && what !== 'place') return `<img class="marble" src="img/shot/${what}.webp" alt="" loading="lazy">`;
  const src = PLACE[n.id] || (what === 'thing' && n.id !== 'bulka' ? 'lipstick' : '');
  return src ? `<img class="${src === 'lipstick' ? 'object' : ''}" src="img/${src}.webp" alt="" loading="lazy">` : '';
};
// text on a video, the way the apps write it: white box, or plain white letters on a dark clip
const PLAIN = ['cold', 'dark', 'ballroom'];
const words = (text, n, l = n?.lang[0]) => text ? `<q class="${n && PLAIN.includes(n.id) ? 'plain' : ''}"${/[а-яё]/i.test(text) ? ' lang="ru"' : ''}>${text}</q>` : '';
const secs = s => s >= 60 ? `${Math.floor(s / 60)} min${s % 60 ? ' ' + s % 60 : ''}` : `${s} s`;

function showNiche(id) {
  const n = byId(id), root = $('#niche'), i = NICHES.indexOf(n), next = NICHES[(i + 1) % NICHES.length], total = n.shots.reduce((s, x) => s + x[0], 0);
  const kept = mine.niches.includes(id);
  root.innerHTML = `<div class="band white top niche">
    <div class="niche-pic"><div class="frame">${media(n.pic)}<p class="over"></p></div>
      <div class="lines" role="group" aria-label="Try another first line">${n.hooks.map((h, k) => `<button data-hook="${k}" aria-pressed="${k === 0}" aria-label="First line ${k + 1}">${k + 1}</button>`).join('')}<span>first lines</span></div></div>
    <div class="niche-text"><a class="back" href="#niches">All ideas</a><h1>${n.t}</h1><p class="lead">${n.line}</p>
      <dl class="facts"><dt>Language</dt><dd>${langs(n)}</dd><dt>Your face</dt><dd>${n.face}</dd><dt>Length</dt><dd>${secs(total)}</dd></dl>
      <button class="btn" data-keep="${id}" aria-pressed="${kept}">${kept ? 'Kept in your list' : 'I want to try this'}</button>
      <h3>How it works</h3><p>${n.how}</p>
      <h3>Why you</h3><p>${n.you}</p>
      <h3>Is it full already?</h3><p>${n.open}</p>
    </div></div>
    <div class="band sky"><h2>First lines</h2><ul class="hooks">${n.hooks.map(([l, line, tr]) => `<li><p${l === 'ru' ? ' lang="ru"' : ''}>${line}</p>${tr ? `<span>${tr}</span>` : ''}</li>`).join('')}</ul></div>
    <div class="band ink"><h2>Shot by shot</h2><ol class="board" tabindex="0" aria-label="The shots, scroll to the side">${n.shots.map(([s, what, act, text], k) => `<li><div class="frame c${k % 3}">${still(n, what)}${text ? `<p class="over">${words(text)}</p>` : ''}</div><b>${secs(s)}</b><p>${act}</p></li>`).join('')}</ol></div>
    <div class="band lemon two"><div><h2>Who pays</h2><p>${n.money}</p><p><a href="#money">Open the calculators</a></p></div><div><h2>Do this today</h2><p>${n.first}</p></div></div>
    <div class="band white two"><div><h3>Be careful</h3><p>${n.trap}</p></div><div><h3>Look at these</h3><ul class="plain">${n.refs.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></div></div>
    <a class="band pink next" href="#n/${next.id}"><span>Next idea</span><b>${next.t}</b></a>`;
  const over = $('.niche-pic .over', root), hook = k => { const [l, line] = n.hooks[k]; over.innerHTML = line.startsWith('(') ? '' : words(line, n, l); $$('[data-hook]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.hook == k)); };
  hook(0);
  root.onclick = e => { const b = e.target.closest('[data-hook]'); if (b) hook(b.dataset.hook); };
  playAll(root);
}

document.addEventListener('click', e => {
  const f = e.target.closest('[data-filter]'), k = e.target.closest('[data-keep]');
  if (f) { filter = f.dataset.filter; showNiches(); $(`[data-filter=${filter}]`).focus(); }
  if (k) {
    flip('niches', k.dataset.keep);
    const on = mine.niches.includes(k.dataset.keep);
    k.setAttribute('aria-pressed', on);
    if (k.classList.contains('keep')) k.innerHTML = heart(on); else k.textContent = on ? 'Kept in your list' : 'I want to try this';
  }
});
listeners.push(() => { const b = $('[data-filter=mine]'); if (b) b.textContent = `Kept (${mine.niches.length})`; });
