/* the lipstick slider. The smear goes from the careful month to the dream month, the dark line is the normal one */
const OPENS = [
  [0, 'At this size nobody pays for your followers. But brands already pay for product videos they post themselves, about €70 each in Bulgaria.'],
  [500, 'Open now: gifts from viewers on Instagram, and the first level of YouTube, if people have watched you for 3,000 hours in a year.'],
  [1000, 'Open now: the place where brands look for creators on Instagram, and adverts on YouTube when people have watched you for 8,000 hours.'],
  [3000, 'A reel for a Bulgarian brand goes from €70 to about €120 here.'],
  [10000, 'Open now: paid subscriptions on Instagram. A reel in Bulgaria is about €200, abroad about €370.'],
  [50000, 'In Bulgaria people of this size ask about €600 for a reel, but only eight of them answered. Abroad it is about €370.'],
  [100000, 'In a French survey, only from this size do most creators pass €10,000 a year: 68 out of 100. How many jobs a month that takes, nobody has counted.'],
];
// who earned the dream month
const REAL = [
  [0, 'a woman with about 400 followers sold three product videos, €490, 18 days after her first try. The job site she used tells this story.'],
  [900, 'a man with a few thousand followers got a contract for eight videos a month, €1,400.'],
  [3500, 'Zoey, beauty, about 6,000 on TikTok, €2,710 in February 2026.'],
  [9000, 'Abi, beauty, 14,000 on TikTok and a normal office job, €3,740 in January 2026.'],
  [35000, 'Chad, 52,000 on Instagram, €9,350 in the best months, €5,600 in a usual one.'],
  [90000, 'Tchoupi, 115,800 on TikTok, films cities, €11,670 a month at the end of 2025.'],
  [180000, 'Michael, over 200,000, part-time, €13,790 in October 2026 and only €2,600 in November.'],
];
const LO = 200, HI = 250000, STEPS_X = 1000;
const toFollowers = v => LO * (HI / LO) ** (v / STEPS_X);
const toX = f => clamp(Math.log(f / LO) / Math.log(HI / LO), 0, 1);
const paint = new Image(); paint.src = 'img/paint.webp';

function smear(root, { start = 237, people = [], glide } = {}) {
  root.innerHTML = `<p class="smear-size"></p><div class="smear-read"><p><b class="sum normal"></b>a normal month</p><p><b class="sum dream"></b><span class="dream-who"></span></p></div>
    <div class="smear-box"><canvas aria-hidden="true"></canvas><img src="img/lipstick.webp" alt="" width="419" height="615">
    <input type="range" min="0" max="${STEPS_X}" value="${Math.round(toX(start) * STEPS_X)}" aria-label="Number of followers"></div>
    <p class="smear-opens"></p>`;
  const [box, canvas, stick, input] = [$('.smear-box', root), $('canvas', root), $('img', root), $('input', root)], x = canvas.getContext('2d');
  let w = 0, h = 0;
  const top = 16, foot = 34, max = 14500;
  const at = (f, money) => [toX(f) * (w - 24) + 6, top + (h - top - foot) * (1 - money / max)];
  // hand-made edge: the same small waves every time
  const wave = (i, k) => Math.sin(i * .61 + k) * 1.7 + Math.sin(i * 1.7 + k * 3) * 1.1;
  function draw() {
    const f = toFollowers(+input.value), end = +input.value / STEPS_X, n = 90;
    x.clearRect(0, 0, w, h);
    x.font = `600 ${w < 600 ? 13 : 15}px 'Sofia Sans'`;
    x.fillStyle = '#4b0f1e'; x.strokeStyle = '#4b0f1e';
    for (const s of w < 600 ? [1000, 10000, 100000] : [1000, 5000, 10000, 25000, 50000, 100000, 250000]) {
      const [px] = at(s, 0);
      x.globalAlpha = .22; x.fillRect(px, top, 1, h - top - foot); x.globalAlpha = 1;
      x.textAlign = s === 250000 ? 'right' : 'center'; x.fillText(short(s), s === 250000 ? w - 2 : px, h - 10);
    }
    x.textAlign = 'left'; if (w > 320) x.fillText('followers', 0, h - 10);
    const pts = kind => Array.from({ length: n + 1 }, (_, i) => toFollowers(i / n * STEPS_X)).map(q => at(q, monthAt(kind, q)));
    const [low, mid, high] = ['careful', 'normal', 'dream'].map(pts);
    // what is still in front of her: only a thin outline
    x.setLineDash([2, 6]); x.lineWidth = 1.5; x.globalAlpha = .55;
    for (const l of [high, low]) { x.beginPath(); l.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }
    x.setLineDash([]); x.globalAlpha = 1;
    const last = Math.max(1, Math.round(end * n));
    x.beginPath();
    for (let i = 0; i <= last; i++) x.lineTo(high[i][0], high[i][1] - 5 + wave(i, 1));
    for (let i = last; i >= 0; i--) x.lineTo(low[i][0] + (i === last ? 5 : 0), Math.min(h - foot + 4, low[i][1] + 5 + wave(i, 2)));
    x.closePath();
    x.fillStyle = paint.complete && paint.naturalWidth ? x.createPattern(paint, 'repeat') : '#de2c0a'; x.fill();
    x.beginPath(); mid.slice(0, last + 1).forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b));
    x.strokeStyle = '#4b0f1e'; x.lineWidth = 3; x.stroke();
    const [tx, ty] = [mid[last][0], mid[last][1]], tilt = -102 - 50 * end; // like a pencil: the point touches the line, the body stays above
    stick.style.transform = `translate(${tx}px, ${ty}px) rotate(${tilt}deg) translate(-7%, -5%)`;
    const m = monthAt('normal', f);
    $('.smear-size', root).textContent = `With ${num(f < 1000 ? f : round(f))} followers`;
    $('.normal', root).textContent = euro(round(m)); $('.dream', root).textContent = euro(Math.round(monthAt('dream', f) / 10) * 10);
    $('.dream-who', root).textContent = 'a dream month. The closest real case: ' + REAL.filter(o => o[0] <= f * 1.02).pop()[1];
    $('.smear-opens', root).textContent = OPENS.filter(o => o[0] <= f).pop()[1];
    input.setAttribute('aria-valuetext', `${num(round(f))} followers, normal month ${euro(round(m))}, dream month ${euro(round(monthAt('dream', f)))}`);
  }
  function size() {
    const r = box.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (!r.width) return;
    [w, h] = [r.width, r.height]; canvas.width = w * d; canvas.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    draw();
    $$('.who', root).forEach(el => el.remove());
    people.forEach((p, i) => { const [a, b] = at(p.f, Math.min(max, p.e)); box.insertAdjacentHTML('beforeend', `<span class="who" style="left:${a}px;top:${b}px" title="${p.name}: ${euro(p.e)} a month">${i + 1}</span>`); });
  }
  input.addEventListener('input', draw);
  // Safari on iPhone moves a range only by its own small thumb, and here it is invisible. So the whole drawing takes the finger
  const drag = e => { const r = box.getBoundingClientRect(); input.value = clamp((e.clientX - r.left - 6) / (r.width - 24), 0, 1) * STEPS_X; input.dispatchEvent(new Event('input')); };
  // a finger that goes up or down is a scroll, so the lipstick waits until the finger goes to the side
  let down = null;
  box.addEventListener('pointerdown', e => { if (e.button) return; box.setPointerCapture(e.pointerId); down = e.pointerType === 'mouse' ? null : e; if (!down) drag(e); });
  box.addEventListener('pointermove', e => { if (!box.hasPointerCapture(e.pointerId) || down && Math.abs(e.clientX - down.clientX) < Math.abs(e.clientY - down.clientY) + 4) return; down = null; drag(e); });
  box.addEventListener('pointerup', e => { if (!box.hasPointerCapture(e.pointerId)) return; drag(e); if (e.pointerType === 'mouse') input.focus({ preventScroll: true }); });
  // the first time she sees it, the lipstick moves alone to show how it works. It stops as soon as she touches it
  if (glide && !calm.matches) {
    let mineNow = false;
    ['pointerdown', 'keydown', 'input'].forEach(e => input.addEventListener(e, () => { mineNow = true; }));
    box.classList.add('draw'); onSeen.observe(box);
    box.addEventListener('seen', () => { const from = +input.value, to = toX(glide) * STEPS_X, t0 = performance.now() + 500; requestAnimationFrame(function go(t) { if (mineNow) return; const p = clamp((t - t0) / 1800, 0, 1); input.value = from + (to - from) * (p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2); draw(); if (p < 1) requestAnimationFrame(go); }); }, { once: true });
  }
  paint.addEventListener('load', draw);
  new ResizeObserver(size).observe(box);
  document.fonts?.ready.then(size);
}
