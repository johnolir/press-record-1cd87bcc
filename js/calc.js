/* seven calculators. Each one: a question, a few sliders, one big answer */
const LOG = (min, max) => ({ log: [min, max] });
const slider = (id, label, value, opt) => ({ id, label, value, ...opt });
const pick = (id, label, value, options) => ({ id, label, value, options });
const many = (id, label, options) => ({ id, label, value: [], options, multi: true });

function calculator(root, { inputs, out }) {
  const toRaw = (i, v) => i.log ? Math.log(v / i.log[0]) / Math.log(i.log[1] / i.log[0]) * 1000 : v;
  const fromRaw = (i, v) => i.log ? round(i.log[0] * (i.log[1] / i.log[0]) ** (v / 1000)) : +v;
  const show = (i, v) => (i.fmt || num)(v);
  root.innerHTML = `<div class="knobs">${inputs.map(i => i.options
    ? `<fieldset><legend>${i.label}</legend>${Object.entries(i.options).map(([k, name]) => `<label class="chip"><input type="${i.multi ? 'checkbox' : 'radio'}" name="${root.id}-${i.id}" value="${k}" ${i.value === k ? 'checked' : ''}><span>${name}</span></label>`).join('')}</fieldset>`
    : `<label class="knob"><span>${i.label}</span><output></output><input type="range" name="${i.id}" min="${i.log ? 0 : i.min ?? 0}" max="${i.log ? 1000 : i.max}" step="${i.log ? 1 : i.step ?? 1}" value="${toRaw(i, i.value)}"></label>`).join('')}</div><div class="answer" aria-live="polite"></div>`;
  const run = () => {
    const v = Object.fromEntries(inputs.map(i => {
      const els = $$(i.options ? `[name="${root.id}-${i.id}"]` : `[name="${i.id}"]`, root);
      if (i.options) { const on = els.filter(e => e.checked).map(e => e.value); return [i.id, i.multi ? on : on[0]]; }
      const x = fromRaw(i, +els[0].value);
      els[0].previousElementSibling.textContent = show(i, x); els[0].setAttribute('aria-valuetext', show(i, x));
      els[0].style.setProperty('--at', (els[0].value - els[0].min) / (els[0].max - els[0].min) * 100 + '%');
      return [i.id, x];
    }));
    $('.answer', root).innerHTML = out(v);
  };
  root.addEventListener('input', run); run();
}

const bars = rows => { const top = Math.max(1, ...rows.map(r => r[1])); return `<div class="rows">${rows.map(([n, v, text], i) => `<div><span>${n}</span>${round(v) > 0 ? `<s class="stroke n${i % 2}" style="width:${Math.max(1.5, v / top * 100)}%"></s>` : ''}<b>${text ?? euro(round(v))}</b></div>`).join('')}</div>`; };
const range3 = (a, b, c) => `<p class="three-way"><span>careful <b>${a}</b></span><span>normal <b>${b}</b></span><span>dream <b>${c}</b></span></p>`;
const tally = n => `<span class="tally" aria-hidden="true">${n > 60 ? '' : Array.from({ length: Math.ceil(n / 5) }, (_, i) => `<i class="${n - i * 5 >= 5 ? 'five' : ''}" style="--n:${Math.min(4, n - i * 5)}"></i>`).join('')}</span>`;
const WHO = { bg: 'Bulgarian brands', abroad: 'Brands abroad' };
const PEOPLE = [
  { name: 'Kirsti, under 10,000 followers', f: 8000, e: 350, say: 'About $3,000 in the first eight months of 2025, only from brand posts at $300 to $600.', url: 'https://buffer.com/resources/make-money-nano-creator/' },
  { name: 'Abi, 14,000 on TikTok, beauty', f: 14000, e: 3040, say: 'She has a normal office job. $4,000 of brand deals in January 2026, $2,500 in February. New York prices, and she was chosen by a coach who sells a course.', url: 'https://catarinamello.substack.com/p/i-asked-7-creators-to-share-their' },
  { name: 'A vintage stylist, 14,000 on Telegram, in Russian', f: 14000, e: 900, say: 'From 80,000 roubles a month, with seven-day style lessons at about €40. The closest to you. It is a success story chosen by the payment service.', url: 'https://tribute.tg/main/' },
  { name: 'Wilbania, 75,000, hair and beauty', f: 75000, e: 880, say: '$8,454 received from January to September 2026, and $15,500 more that brands had not paid yet. Brands often pay late.', url: 'https://wilbapm.substack.com/p/month-3-as-a-full-time-creator-money' },
  { name: 'Michael, 200,000, career advice, part-time', f: 200000, e: 3740, say: 'He says $3,000 to $5,000 is his average. $14,746 in October 2026, $2,802 in November. Look at the difference between two months.', url: 'https://michaelnazari.substack.com/p/my-creator-income-dropped-11944-in' },
];

const CALCS = [
  { id: 'month', t: 'Your month', say: 'What comes in when you add everything. Start with what is possible now, one or two product videos. A brand sends you a lipstick, you film it for 20 seconds, they put the video on their own page and pay you. Nobody needs to follow you for that. A guide is a small PDF that people buy from you.',
    inputs: [slider('followers', 'Followers', 1000, LOG(200, 250000)), pick('who', 'Who pays', 'bg', WHO), slider('videos', 'Product videos you make for brands', 2, { max: 15 }), slider('reels', 'Paid posts on your own page', 0, { max: 8 }), slider('sales', 'Guides or lessons you sell', 0, { max: 100 }), slider('price', 'Price of one guide', 12, { min: 5, max: 90, fmt: euro })],
    out: v => { const r = income(v), k = kept('freelancer', r.total); return `<p class="sum">${euro(round(r.total))}</p><p>in this month, before tax. ${r.hours ? `About ${r.hours} hours of work, so ${euro(r.total / r.hours)} an hour.` : ''}</p>${bars([['Product videos', r.parts.videos], ['Paid posts', r.parts.reels], ['Guides', r.parts.sales], ['Links', r.parts.links]])}<p>${r.total > 400 ? `As a registered freelancer in Bulgaria about <b>${euro(round(k))}</b> stay with you.` : 'With so little, talk to an accountant before you register. Once you are registered, you pay at least €183 a month for social insurance in 2027, also when you earn nothing.'}</p>`; } },
  { id: 'grow', t: 'How fast you grow', say: 'It starts with your own numbers: a reel alone gets about 1,160 views, your reels with other makeup artists got 17,500 to 37,400. Look what happens when you move the second slider.',
    inputs: [slider('reels', 'Reels you post alone, each week', 4, { max: 14 }), slider('collabs', 'Reels with somebody, each month', 2, { max: 10 }), slider('collabViews', 'Views on a reel with somebody', 17500, LOG(1000, 200000)), slider('hits', 'Big hits in a year (300,000 views)', 0, { max: 6 }), slider('months', 'Months', 12, { min: 3, max: 24 })],
    out: v => growth(v) },
  { id: 'want', t: 'I want this much', say: 'Say the amount. Every line is one way to get there alone, so you can mix them.',
    inputs: [slider('want', 'Every month', 2000, { min: 200, max: 10000, step: 100, fmt: euro }), pick('step', 'Your size', '1', { 0: 'under 3,000', 1: '3,000 to 10,000', 2: '10,000 to 100,000' })],
    out: v => {
      const b = backwards(v.want, +v.step), day = (n, d, w) => n <= d ? '' : `That is ${Math.round(n / 30 * 10) / 10} ${w} a day.`;
      const row = (n, unit, note) => `<li><b>${num(n)}</b><div><span>${unit}</span>${tally(n)}<small>${note}</small></div></li>`;
      return `<ul class="ways">${row(b.videos, 'product videos at €144', b.videos * 5 > 170 ? `${b.videos * 5} hours. Not possible alone.` : `${b.videos * 5} hours of work. No followers needed.`)}${row(b.reels, `paid posts at ${euro(PRICES.abroad.reel[+v.step])}`, b.reels > 6 ? 'Too many adverts, people will leave. Four or five a month is the limit.' : 'Possible, when brands know you.')}${row(b.members, 'people in a closed Telegram club at €8', 'Half of them leave after the first month, so new ones have to come.')}${row(b.guides, 'guides at €12', day(b.guides, 60, 'sales'))}<li><b>${short(round(b.views))}</b><div><span>views on long YouTube videos</span><small>For a new channel. Short videos do not count here.</small></div></li></ul><p>${mix(v.want, +v.step)}</p>`; } },
  { id: 'tube', t: 'YouTube', say: 'The only app that pays you well for views when you live in Bulgaria. But only long videos, and it matters who is watching.',
    inputs: [pick('topic', 'What kind of channel', 'first', { first: 'New, any subject', lifestyle: 'Lifestyle, beauty', essays: 'Essays, psychology', humour: 'Humour', travel: 'Travel, life abroad', russian: 'In Russian' }), slider('videos', 'Long videos in a month', 3, { min: 1, max: 12 }), slider('views', 'Views on each', 2000, LOG(100, 500000)), slider('minutes', 'Minutes people watch', 4, { min: 1, max: 15 }), slider('outside', 'Viewers outside Russia (only for “In Russian”)', 60, { max: 100, step: 5, fmt: v => v + '%' })],
    out: v => { const ru = v.topic === 'russian', [a, b, c] = youtube({ ...v, outside: ru ? v.outside / 100 : 1 }), m = monthsToHours(v); return `<p class="sum">${euro(round(b))}</p><p>a month from adverts, when they are switched on.</p>${range3(euro(round(a)), euro(round(b)), euro(round(c)))}<p>${m > 12 ? `<b>Adverts would not open yet.</b> You need 8,000 hours of watching in 12 months (from February 2027), and with these videos it takes ${Math.round(m)} months. More views, or longer watching.` : `<b>The 8,000 hours are there after about ${Math.max(1, Math.ceil(m))} ${Math.ceil(m) > 1 ? 'months' : 'month'}.</b> You also need 1,000 subscribers.`}</p><p class="small">${ru ? 'Views from inside Russia pay zero.' : '“New” is what channels under 10,000 subscribers really got in their first paid months. Viewers in the USA bring more, viewers in Bulgaria about €0.70 for 1,000 views.'} A channel with less than 1,000 subscribers gets about 155 views on a normal video, with 10,000 to 50,000 about 4,700.</p>`; } },
  { id: 'job', t: 'The price of one job', say: 'For the moment a brand writes “what is your price?”. Choose, then copy the answer.',
    inputs: [pick('type', 'What they want', 'video', { video: 'Product video, they post it', reel: 'Reel on your page', tiktok: 'TikTok on your page', story: 'Stories' }), pick('who', 'Who asks', 'bg', WHO), pick('step', 'Your followers', '0', { 0: 'under 3,000', 1: '3,000 to 10,000', 2: '10,000 to 50,000', 3: '50,000 to 100,000' }), many('extras', 'They also want', { ads: 'To use it in adverts for 3 months', account: 'Adverts from your account', rivals: 'No other brand like them for 3 months' })],
    out: v => { const p = jobPrice({ ...v, step: +v.step }), ask = Math.round(p / .83 / 10) * 10; return `<p class="sum">${euro(Math.round(p / 5) * 5)}</p><p>is a fair price. <b>Ask for ${euro(ask)}</b>, because most people end a bit lower than they start.</p><blockquote>${offer(v, ask)}</blockquote><button class="btn line" data-offer>Copy the answer</button><p class="small">If you do not name the extras, brands think they are free. In 8 of 10 contracts they were.</p>`; } },
  { id: 'club', t: 'A closed Telegram club', say: 'People pay every month to be inside: one film a month, or your makeup answers, or one lesson. In Russian, for people who already like you.',
    inputs: [slider('subs', 'People in your open channel', 2000, LOG(100, 50000)), slider('join', 'How many of 100 join', 2, { min: .5, max: 8, step: .5 }), slider('price', 'Price for a month', 7, { min: 3, max: 20, fmt: euro })],
    out: v => { const c = club(v); return `<p class="sum">${euro(round(c.first))}</p><p>in the first month, from ${c.members === 1 ? 'one person' : num(c.members) + ' people'}.</p>${bars([['First month', c.first], ['Second, if nobody new comes', c.second]])}<p>About half of the people do not pay a second time. It is normal, everybody has it. So a club is a second step, not a first one.</p><p class="small">The payment service keeps 10%. The middle club has between 14 and 100 people, it depends on the subject. Half of the clubs are smaller, and clubs where nobody ever paid are not counted. About psychology they cost about €12 a month, about lifestyle about €4.</p>`; } },
  { id: 'keep', t: 'What stays with you', say: 'Income tax in Bulgaria is only 10%. When you earn little, the social insurance costs you more than the tax. These are the rules for 2027.',
    inputs: [slider('i', 'What comes in, every month', 1500, { min: 0, max: 10000, step: 100, fmt: euro })],
    out: v => { const k = ['freelancer', 'company', 'trader'].map(t => [t, kept(t, v.i)]), names = { freelancer: 'Freelancer', company: 'Your own company', trader: 'If they call it a business' }, best = k[0][1]; return `<p class="sum">${euro(best < 0 ? Math.round(best) : round(best)).replace('€-', '-€')}</p><p>${best < 0 ? 'You would lose money this month. The insurance has to be paid even when nothing comes in, so earn first, then register.' : `stay with you as a freelancer, ${Math.round(best / v.i * 100)}% of it.`}</p>${bars(k.map(([t, n]) => [names[t], Math.max(0, n), n < 0 ? 'less than zero' : euro(round(n))]))}<p class="small">Freelancer: 25% of your income is not taxed, then social insurance, then 10%. Company: 10% and 5%, with an accountant for €200 a month, so at your size it does not help. The third line is the risk: for a regular YouTube channel the tax office wrote that it is a business, 15% on the profit (here with 10% of costs). Pay one hour with an accountant before you register anything. Ask about VAT too: for money from Google or Meta you need a special registration, even for the first euro.</p>`; } },
];

const offer = (v, ask) => {
  const what = { video: 'one vertical video of 20 to 30 seconds with your product, two versions of the first three seconds and one round of changes', reel: 'one reel on my page with your product, in my style, and one round of changes', tiktok: 'one TikTok on my page with your product and one round of changes', story: 'a set of three stories with your link' }[v.type];
  const ex = { ads: 'the right to use it in your adverts for 3 months', account: 'adverts from my account for one month', rivals: 'no work with similar brands for 3 months' };
  return `Hello, thank you for writing. For ${euro(ask)} you get ${what}.${v.extras.length ? ` The price includes ${v.extras.map(e => ex[e]).join(', and ')}.` : ' Use in paid adverts is not included, I can add it.'} I can send the first version 7 days after I receive the product. Half is paid at the start. Maria`;
};
const mix = (want, step) => {
  const p = PRICES.abroad, videos = clamp(Math.round(want * .45 / p.video[step]), 1, 12), reels = clamp(Math.round(want * .35 / p.reel[step]), 0, 4), rest = Math.max(0, want - videos * p.video[step] - reels * p.reel[step]), guides = Math.ceil(rest / (12 * .9));
  return `<b>A mix that feels like a life:</b> ${videos} product ${videos > 1 ? 'videos' : 'video'}${reels ? `, ${reels} paid ${reels > 1 ? 'posts' : 'post'}` : ''}${guides ? `, and ${num(guides)} ${guides > 1 ? 'guides' : 'guide'} at €12` : ''}.${guides > 150 ? ' That is a lot of guides, so at this size it is still a dream. It gets normal when your page grows.' : ''}`;
};

function growth({ reels, collabs, collabViews, hits, months }) {
  const base = { start: 237, reels, collabs, hits, months, alone: 1160, collabViews };
  const [a, b, c] = ['careful', 'normal', 'dream'].map(k => grow({ ...base, perThousand: PER_THOUSAND[k] })), end = l => l[months], top = Math.max(1000, end(c)) * 1.08;
  const X = m => m / months * 100, Y = f => 100 - f / top * 100, line = l => l.map((f, m) => `${m ? 'L' : 'M'}${X(m).toFixed(2)} ${Y(f).toFixed(2)}`).join('');
  const area = `${line(c)}${a.map((f, m) => `L${X(months - m).toFixed(2)} ${Y(a[months - m]).toFixed(2)}`).join('')}Z`;
  const goal = [100000, 50000, 10000, 5000, 1000].find(g => end(c) >= g), when = goal && c.findIndex(f => f >= goal);
  return `<p class="sum">${num(round(end(b)))}</p><p>followers after ${months} months if it goes normally.</p>
    <figure class="plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><pattern id="paint" patternUnits="userSpaceOnUse" width="80" height="130"><image href="img/paint.webp" width="80" height="130" preserveAspectRatio="none"/></pattern><path class="area" style="fill:url(#paint)" d="${area}"/><path class="mid" d="${line(b)}"/></svg><span style="top:${Y(end(c))}%">dream ${num(round(end(c)))}</span><span class="n" style="top:${Math.max(Y(end(b)), Y(end(c)) + 13)}%">normal ${num(round(end(b)))}</span><figcaption><span>today, 237</span><span>month ${months}</span></figcaption></figure>
    <p>${goal ? `If people like the page a lot, ${num(goal)} followers come in month ${when}. ` : ''}<b>One more reel with somebody does as much as ${Math.round(collabViews / 1160)} ${collabViews < 1740 ? 'reel' : 'reels'} alone.</b> The big number comes from the size of the other page. With a friend of your size, count on about one and a half times.</p>
    <p class="small">Careful, normal and dream mean 0.3, 1 or 4 new followers for 1,000 views. It is slow on paper and jumps in real life: about one reel in thirteen goes much further than the others. One Russian-speaking girl of 23 went to 8,000 in three months in 2026, she could already film very well.</p>`;
}

const SOURCES = [['Prices of 150 creators in Bulgaria, January 2026', 'https://influencermedia.bg/popitahme-150-nano-i-mikro-influensari-kakvi-sa-czenite-im-v-evro/'], ['120,000 real deals with creators, 2025 and 2026', 'https://www.kolect.ai/guides/influencer-rates'], ['Income of 1,300 French creators by size', 'https://assets.reech.com/hubfs/Etude-Reech-2024-les-influenceurs-les-marques.pdf'], ['Average price of a product video, 2025', 'https://www.kolect.ai/guides/ugc-rates'], ['YouTube money from 300 channels', 'https://air.io/en/air-data-findings/youtube-monetization-statistics-2026'], ['Closed clubs on Telegram, by Tribute', 'https://tribute.tg/blog/kak-naznachit-cenu-platnoy-podpiski/'], ['Income tax law in Bulgaria', 'https://lex.bg/laws/ldoc/2135538631'], ['Social insurance in Bulgaria, 2027', 'https://kik-info.com/novini/novini-i-akcenti/2027-Osigurovki-MRZ-MOD-TZPB-bolnichni-oblekcheniya.209049.php']];

function showMoney() {
  const tones = ['white', 'sky', 'lemon', 'white', 'pink', 'white', 'sky'];
  $('#money').innerHTML = `<div class="band lemon top"><h1>What it can pay</h1><p class="lead">Move the lipstick, then find your questions below. The numbered dots are real people who published what they earn, in an ordinary month.</p><div class="smear" id="smear-money"></div>
    <ol class="people">${PEOPLE.map(p => `<li><a href="${p.url}" target="_blank" rel="noopener">${p.name}</a>, about ${euro(p.e)} a month. ${p.say}</li>`).join('')}</ol></div>
  <nav class="band ink jump" aria-label="Calculators"><ul>${CALCS.map(c => `<li><button data-jump="${c.id}">${c.t}</button></li>`).join('')}</ul></nav>
  ${CALCS.map((c, i) => `<div class="band ${tones[i]} calc" id="c-${c.id}"><div class="calc-head"><h2 tabindex="-1">${c.t}</h2><p class="lead">${c.say}</p></div><div class="calc-box" id="calc-${c.id}"></div></div>`).join('')}
  <div class="band lemon"><h2>Where the numbers come from</h2><p class="lead">Prices and tax rules are from these pages, read in December 2026. How many jobs you get in a month, nobody knows, so those are my guesses, and that is why there are sliders. Most small pages earn nothing: in France 62% of creators under 5,000 followers got zero in a year. That is why the careful line starts at zero.</p><ul class="plain">${SOURCES.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul><p class="small">The marble woman is Salmacis, by François-Joseph Bosio, scanned by Three D Scans. The lipstick is new. Clips from Mixkit, photos from Unsplash.</p></div>`;
  smear($('#smear-money'), { start: 10000, people: PEOPLE });
  CALCS.forEach(c => calculator($('#calc-' + c.id), c));
  $('#money').addEventListener('click', e => {
    const j = e.target.closest('[data-jump]');
    if (j) { const h = $(`#c-${j.dataset.jump} h2`); h.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true }); }
    if (e.target.matches('[data-offer]')) copy(e.target.previousElementSibling.textContent, e.target);
  });
}
