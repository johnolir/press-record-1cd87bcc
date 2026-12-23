/* drawings: everything red is painted with the same lipstick */
const HER = { alone: [2300, 3245, 122, 2299, 688, 396, 1160, 303, 1964], together: [35100, 37400, 17500] };
const OTHERS = [['Viola', '106K', 36800, 47000, 145000], ['Hanna', '124K', 11300, 28000, 64400], ['Kotryna', '51K', 2000, 32800, 305000], ['Lara', '32K', 1500, 6500, 52100], ['Golaida', '68K', 124, 6000, 354000]];

function drawYou() {
  const pos = v => clamp((Math.log10(v) - 2) / (Math.log10(400000) - 2), 0, 1) * 100, dot = (v, c, t) => `<i class="dot ${c}" style="left:${pos(v)}%" title="${t}: ${num(v)} views"></i>`;
  $('#dots').innerHTML = `<ul class="dots"><li class="axis" aria-hidden="true"><b></b><div>${[100, 1000, 10000, 100000].map(v => `<span style="left:${pos(v)}%">${short(v)}</span>`).join('')}</div></li>
    <li class="her"><b>You <small>237</small></b><div><em class="tag" style="left:${pos(700)}%">alone</em><em class="tag" style="left:${pos(26000)}%">with somebody</em>${HER.alone.map(v => dot(v, 'open', 'You, alone')).join('')}${HER.together.map(v => dot(v, 'full', 'You, with another makeup artist')).join('')}</div></li>
    ${OTHERS.map(([n, f, lo, mid, hi], i) => `<li><b>${n} <small>${f}</small></b><div><s class="stroke n${i % 2}" style="left:${pos(lo)}%;width:${pos(hi) - pos(lo)}%"></s>${dot(mid, 'mid', n + ', the middle reel')}<em style="left:${pos(mid)}%">${short(mid)}</em></div></li>`).join('')}</ul>
    <details class="table"><summary>The same numbers as a table</summary><table><tr><th>Page</th><th>Lowest</th><th>Middle</th><th>Highest</th></tr><tr><td>You, alone</td><td>122</td><td>1,160</td><td>3,245</td></tr><tr><td>You, with somebody</td><td>17,500</td><td>35,100</td><td>37,400</td></tr>${OTHERS.map(o => `<tr><td>${o[0]}</td>${o.slice(2).map(v => `<td>${num(v)}</td>`).join('')}</tr>`).join('')}</table></details>`;
  drawMinis();
}

const SPEAKERS = [['Kazakhstan', 13.1, 'M on Instagram'], ['Belarus', 3.9, 'M on Instagram'], ['Germany', 1.9, 'M people'], ['Israel', 1.2, 'M people'], ['USA', 1, 'M people'], ['Estonia', .37, 'M people']];
const DOORS = [
  ['Any size', ['Product videos that a brand posts itself', 'Links with a commission: Notino, YesStyle', 'A guide, a lesson or a closed Telegram club']],
  [200, ['Trial reels on Instagram, with a free creator account: shown only to strangers first. You are here']],
  [500, ['Gifts from viewers on Instagram', 'First level of YouTube, with 3,000 hours watched in a year: viewers can pay you']],
  [1000, ['Instagram’s own place where brands look for creators', 'Adverts on YouTube, with the hours below', 'Half of the advert money in your Telegram channel, less than €2 a month at the beginning']],
  [10000, ['Monthly subscriptions on Instagram']],
];
const YEAR = [
  ['Winter', 'clip/cold', 'Sofia at night', 'It is dark at five, so dark luxury is free. When you want white, there is snow in Bansko until March.'],
  ['March, April', 'photo/sofia', 'Sofia in flowers', 'On 1 March everybody wears a red and white thread, the martenitsa. Explain it badly. Then the tulips come.'],
  ['May', 'photo/plovdiv', 'old Plovdiv', 'Stones that kill heels. Walk on them.'],
  ['June', 'photo/bulgaria', 'roses', 'The rose festival in Kazanlak is at the beginning of June, then comes the lavender. Perfume, makeup, everything pink.'],
  ['Summer', 'photo/lighthouse', 'the Black Sea', 'June to September. Many of the people who watch you have a memory of it.'],
  ['Autumn', 'clip/sea', 'empty beaches', 'The best season for the cold girl. Nobody in the frame.'],
];
const PLACES = [['Instagram reel', 'The main one. Cover with a title in the middle.'], ['TikTok', 'Same video. Say the subject out loud and write it, people search there.'], ['YouTube Shorts', 'Same video, under 60 seconds. It leads to your long ones.'], ['Telegram', 'The video, plus the thing you did not say in it.'], ['Your folder for brands', 'The version without text. This is how you get paid jobs.']];

function drawWhere() {
  $('#speakers').innerHTML = SPEAKERS.map(([n, v, u], i) => `<div><b>${n}</b><s class="stroke n${i % 2}" style="width:${Math.max(2, v / 13.1 * 100)}%"></s><span>${v < 1 ? '370,000 people' : v + u}</span></div>`).join('');
  $('#doors').innerHTML = `<ol class="doors">${DOORS.map(([f, list]) => `<li${f === 200 ? ' class="here"' : ''}><b>${typeof f === 'number' ? num(f) : f}</b><ul>${list.map(t => `<li>${t}</li>`).join('')}</ul></li>`).join('')}</ol>`;
  $('#once').innerHTML = `<div class="once"><div class="frame"><img src="img/clip/lips.webp" alt="" loading="lazy"></div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${[10, 30, 50, 70, 90].map(y => `<path d="M0 50C45 50 45 ${y} 100 ${y}"/>`).join('')}</svg>
    <ol>${PLACES.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol></div>`;
  $('#year').innerHTML = `<ol class="year strip" tabindex="0" aria-label="What to film in Bulgaria, by season. Scroll to the side">${YEAR.map(([when, pic, t, say]) => `<li><div class="frame"><img src="img/${pic}.webp" alt="" loading="lazy"></div><b>${when}: ${t}</b><p>${say}</p></li>`).join('')}</ol>`;
}
