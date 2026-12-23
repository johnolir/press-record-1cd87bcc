/* the light laboratory, the eight shots, the first line, the 20 seconds */
const LIGHTS = [
  [.05, 'In front of her', 'Everything is visible and nothing is a secret. Clean, honest, a bit boring.', 'Products, colours, lessons.', 'Stand with your nose to the window.', ['cheap', 'seoul']],
  [.17, 'In front, a little to the side', 'The face gets a shape and the lipstick gets a shine. This is the classic light for a face. If you learn only one light, learn this one.', 'Almost everything.', 'Nose to the window, then turn slowly until one cheek is a little darker. Stop there. Hold a white paper next to the dark cheek.', ['says', 'ready', 'client']],
  [.3, 'At her side', 'Half of the face goes away. The viewer wants to know what is in the other half.', 'Manipulation, films, stories.', 'Your shoulder touches the window. No paper on the other side.', ['manip', 'film']],
  [.43, 'Behind her shoulder', 'Only a line of light on the edge. This is the dark luxury look, and it costs one lamp.', 'Rings, perfume, a neck, silence.', 'Put the lamp behind your shoulder, half a metre away, where the phone does not see it. Stand more than two metres from the wall and it turns black by itself.', ['dark', 'perfume']],
  [.51, 'Behind her', 'She is a shape, not a person. Nobody can recognise you.', 'Dance, no face, first seconds.', 'Your back to the window. On the phone screen, press on the window and hold until you see “AE/AF LOCK”. Now you are a shadow.', ['moves']],
];
const SHOTS = [
  ['face', 'Face', 'Phone 70 cm away, at the height of your eyes.', 'For talking and for reactions.'], ['eye', 'One eye', 'Phone 5 cm away. Many iPhones switch to macro alone. If yours stays blurry, go back to 15 cm and zoom in.', 'For the thing she does not say.'], ['lips', 'Mouth', '10 cm, a bit from the side.', 'For one sentence, or one lipstick.'], ['profile', 'From the side', 'She does not look at us.', 'So we can look at her. For stories.'],
  ['back', 'From behind', 'Follow her, two metres.', 'People wait for the face. Good beginning.'], ['above', 'From above', 'Phone higher than your head.', 'She looks small and honest.'], ['below', 'From below', 'Phone on the floor.', 'Power. Also for heels.'], ['hand', 'Hand', 'The thing, two fingers, slowly.', 'Every brand pays for this one.'],
];
const PARTS = [[3, 'lips', 'First line', 'Start in the middle. No hello, no “today I will show you”.'], [5, 'face', 'Why', 'What happened, in one sentence.'], [7, 'eye', 'The strange detail', 'The thing only you noticed. People stay for this.'], [3, 'profile', 'The turn', 'It was not what we thought.'], [2, 'lips', 'First picture again', 'It starts again and they watch twice.']];

function showFilm() {
  lightLab($('#lightlab'));
  $('#shots').innerHTML = SHOTS.map(([id, name, how, use], i) => `<div><div class="frame c${i % 3}"><img class="marble" src="img/shot/${id}.webp" alt="" loading="lazy"></div><b>${name}</b><p>${how}</p><p>${use}</p></div>`).join('');
  hookLab($('#hook'));
  $('#anatomy').innerHTML = `<div class="anatomy"><div class="left"><svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><pattern id="paint-start" patternUnits="userSpaceOnUse" width="60" height="90"><image href="img/paint.webp" width="60" height="90" preserveAspectRatio="none"/></pattern><path class="sure" style="fill:url(#paint-start)" d="M0 2C8 3 14 34 30 39.300V60H0Z"/><path class="open" d="M30 39.300C80 42 140 20 200 22V60H30Z"/></svg><span class="p0">100 people start</span><span class="p1">35 are left after 3 seconds</span><span class="p2">from here it depends on you</span></div>
    <ol>${PARTS.map(([s, pic, t, say]) => `<li style="flex-grow:${s}"><div class="cut"><img src="img/shot/${pic}.webp" alt="" loading="lazy"></div><b>${t}</b><i>${s} s</i><p>${say}</p></li>`).join('')}</ol></div>`;
}

function lightLab(root) {
  root.innerHTML = `<div class="lab"><div class="stage"><div class="ring back"></div><canvas width="840" height="860" role="img" aria-label="Marble head, lit by the window you move"></canvas><div class="ring front"></div><div class="window" aria-hidden="true"><i></i></div></div>
    <div class="lab-say"><label>Turn the window around her<input type="range" min="0" max="100" value="11" aria-describedby="light-name"></label>
      <button class="btn line" aria-pressed="false">Turn off the lamps in the room</button>
      <div aria-live="polite"><h3 id="light-name"></h3><p class="what"></p><p><b>Good for:</b> <span class="good"></span></p><p><b>At home:</b> <span class="home"></span></p><p class="ideas"></p></div></div></div>`;
  const stage = $('.stage', root), light = new Relight($('canvas', root)), range = $('input', root), sw = $('button', root), win = $('.window', root);
  let dark = 0, aim = 0, shown = -1, moving = false;
  function put() {
    const t = +range.value / 100, a = t * 2 * Math.PI, front = Math.cos(a), side = Math.sin(a), behind = Math.max(0, -front), z = LIGHTS.findIndex(l => Math.min(t, 1 - t) < l[0]);
    light.draw(t, dark);
    win.style.left = 50 + side * 44 + '%'; win.style.top = 83 + front * 11 + '%'; win.style.scale = .8 + front * .3; win.style.zIndex = front < -.1 ? 0 : 3;
    stage.style.background = `color-mix(in srgb, color-mix(in srgb, #fff ${(behind ** 2 * 90).toFixed(0)}%, #21070d) ${(dark * 100).toFixed(0)}%, color-mix(in srgb, #fff ${(behind * 60).toFixed(0)}%, #9fd2f7))`;
    if (z === shown) return;
    shown = z;
    const [, name, what, good, home, ids] = LIGHTS[z];
    $('h3', root).textContent = name; $('.what', root).textContent = what; $('.good', root).textContent = good; $('.home', root).textContent = home;
    $('.ideas', root).innerHTML = 'Ideas with this light: ' + ids.map(i => `<a href="#n/${i}">${byId(i).t}</a>`).join(', ');
    range.setAttribute('aria-valuetext', name);
  }
  const fade = () => { dark += (aim - dark) * .16; if (Math.abs(aim - dark) < .01) { dark = aim; moving = false; } put(); if (moving) requestAnimationFrame(fade); };
  range.addEventListener('input', put);
  sw.addEventListener('click', () => {
    aim = 1 - aim; sw.setAttribute('aria-pressed', !!aim); sw.textContent = aim ? 'Turn the lamps on again' : 'Turn off the lamps in the room';
    if (!moving) { moving = true; requestAnimationFrame(fade); }
  });
  // drag anywhere on the picture: she takes the window with her finger
  const drag = e => { const r = stage.getBoundingClientRect(), a = Math.atan2(e.clientX - r.left - r.width / 2, (e.clientY - r.top - r.height * .6)); range.value = Math.round(((a / 2 / Math.PI) + 1) % 1 * 100); put(); };
  stage.addEventListener('pointerdown', e => { stage.setPointerCapture(e.pointerId); drag(e); });
  stage.addEventListener('pointermove', e => { if (stage.hasPointerCapture(e.pointerId)) drag(e); });
  put();
  light.load('on').then(() => { light.last = ''; put(); }); light.load('off').then(() => { light.last = ''; put(); });
}

function hookLab(root) {
  const pics = [['v', 'lips'], ['v', 'cold'], ['v', 'dark'], ['p', 'bulgaria']];
  root.innerHTML = `<div class="hooklab"><div class="frame"><img src="img/clip/lips.webp" alt=""><p class="over"></p><i class="cover t">name of the app</i><i class="cover r">like, send</i><i class="cover b">your name, text, music</i></div>
    <div><label for="hook-in">Your first line</label><textarea id="hook-in" rows="3" maxlength="140">Нюдовая помада. Решение уже принято.</textarea>
    <p class="verdict" aria-live="polite"></p>
    <div class="filters" role="group" aria-label="Picture behind the text">${pics.map((p, i) => `<button data-pic="${i}" aria-pressed="${!i}">${['Lips', 'Night', 'Car', 'Bulgaria'][i]}</button>`).join('')}</div>
    <button class="btn line" data-other>Give me a first line</button>
    <h3>Five ways to begin</h3><ul class="plain"><li>A verdict: “This lipstick is lying.”</li><li>A number: “€41 for a whole day in Sofia.”</li><li>The middle of a fight: “She said yes. I had already packed.”</li><li>A person: “A girl who does her makeup in a taxi is late for a reason.”</li><li>An order: “Do not buy this before you see the light in your bathroom.”</li></ul></div></div>`;
  const text = $('textarea', root), over = $('.over', root), say = $('.verdict', root), all = NICHES.flatMap(n => n.hooks.map(h => h[1])).filter(h => !h.startsWith('(') && h.split(/\s+/).length <= 10); // the longer ones get “Too long” from the check below
  let turn = 0;
  const check = () => {
    const words = text.value.trim().split(/\s+/).filter(Boolean).length, s = words / 3;
    over.innerHTML = '<q></q>'; over.firstChild.textContent = text.value; over.firstChild.lang = text.lang = /[а-яё]/i.test(text.value) ? 'ru' : 'en'; // Russian letter shapes, not Bulgarian
    say.innerHTML = !words ? 'Write one sentence.' : `<b>${words} ${words === 1 ? 'word' : 'words'}, about ${s.toFixed(1)} seconds to read.</b> ${s <= 2.4 ? 'Good. They can read it before they decide to leave.' : s <= 3.4 ? 'At the limit. Try to take out two words.' : 'Too long. Cut it in two: the first half now, the second half after three seconds.'}`;
  };
  text.addEventListener('input', check);
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-pic]');
    if (p) { const [k, name] = pics[p.dataset.pic]; $('.frame img', root).src = k === 'v' ? `img/clip/${name}.webp` : `img/photo/${name}.webp`; $$('[data-pic]', root).forEach(b => b.setAttribute('aria-pressed', b === p)); }
    if (e.target.closest('[data-other]')) { turn = (turn + 7) % all.length; text.value = all[turn]; check(); }
  });
  check();
}
