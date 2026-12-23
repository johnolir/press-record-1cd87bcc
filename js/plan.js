/* 30 days, one small thing a day, ticked and kept in this browser */
const WEEKS = [
  ['Week 1: nobody is watching, good', 'sky', [
    ['Choose one idea. Only one.', 'Ten minutes on the Ideas page. If two are equal, take the one you can film tonight.'],
    ['Find your corner', 'Walk around the flat with the phone at 11:00. Put tape where the light is best.'],
    ['Film the eight shots', 'Five seconds each. Do not post, just look at them.'],
    ['First lesson with Claude', 'Thirty minutes, on the Edit page.'],
    ['Write ten first lines', 'Read them to Krikri. Keep the three where he stops smiling and starts thinking.'],
    ['Film and post number 1', 'Switch Instagram to a creator account first, it is free. Then post it as a trial reel there, and on TikTok. Then put the phone away.'],
    ['Clean the profile', 'One photo of you, and one sentence that says what people will find here. Old posts that do not fit go to the archive, do not delete them. The three reels with other makeup artists stay.']]],
  ['Week 2: three videos, one corner', 'pink', [
    ['Write to two makeup artists', 'Choose two who have more followers than you. “I have an idea for one video together, it takes two hours.” Do not explain more.'],
    ['Film three videos in one hour', 'Same corner, same light, change only the top.'],
    ['Cut them with Claude', 'Prompts 3 to 6 on the Edit page if you talk in them. If you do not talk, use the form “Say what you want”. All three videos in one evening.'],
    ['Post number 2', 'Answer every comment for 30 minutes. With questions, not hearts.'],
    ['Day off', 'Really. Read a book about manipulation, it counts as work.'],
    ['Post number 3', 'Put it on YouTube Shorts too.'],
    ['Post number 4', 'Take the video you like most. Same picture, another first line.']]],
  ['Week 3: with somebody', 'lemon', [
    ['Prepare the video together', 'You bring the idea and the first line. The other person brings the face.'],
    ['Film it', 'Two hours. Film the talk between the takes too. Cut it with Claude the same evening.'],
    ['Post it with both names', 'This is number 5. In Instagram tap “Tag people”, then “Invite collaborator”. The other person has to accept it in the app.'],
    ['Post number 6', 'The most normal one you have. New people are looking at your page now.'],
    ['Film a product you own', 'As if the brand had paid. Twenty seconds. It is the first piece of your portfolio.'],
    ['Post number 7', 'Try the other language, change only the text.'],
    ['Do nothing', 'No numbers today.']]],
  ['Week 4: now you may look', 'white', [
    ['Film three more and cut them', 'They are numbers 8, 9 and 10. You are faster now. Look at the time.'],
    ['Post number 8', ''],
    ['Make a second product video', 'Another product, another light.'],
    ['Post number 9', ''],
    ['Send three offers', 'Small brands that you really use. “Hello, I film short product videos. Here are two. One like this for you costs €80.” Put the two videos with it.'],
    ['Post number 10', 'Ten videos. Most people never get here.'],
    ['Open the numbers', 'Open each reel and tap “View insights”. Which one was sent to friends the most? In which one did most people stay after 3 seconds?'],
    ['Make the best one again', 'Other words, same idea.'],
    ['Decide', 'Another 30 days with this idea, or take the next one from your list. Both are fine, but decide today.']]],
];
const DAYS = WEEKS.flatMap(w => w[2]);
const FLOPS = [
  ['Under 100 views', 'The app did not find who to show it to. Say the subject in the text and in the caption with normal words. Post the next one tomorrow.'],
  ['People leave in the first 3 seconds', 'The good part comes too late. Take away the first two seconds, put another first line, and post this new version as a trial reel.'],
  ['They watch but nobody follows', 'They liked the video and did not understand the page. Your last nine covers must look like one person made them.'],
  ['They follow but nobody writes', 'Ask something that has a wrong answer. “Is this lipstick for a first date or for a divorce?”'],
  ['One video gets a hundred times more', 'Good. Tomorrow you make it again with other words. Not something new.'],
  ['Somebody writes something ugly', 'Delete, block, tea. If it hurts more than an hour, give the phone to Krikri.'],
];
const weekFor = h => { // about 2 hours for one short video at the beginning, an evening of 5 hours for something with another person
  const together = h >= 9 ? 1 : 0, rest = h - together * 3 - 1, long = h >= 16 ? 1 : 0, shorts = Math.max(1, Math.min(7, Math.floor((rest - long * 7) / 2)));
  return { shorts, together, long };
};

function showPlan() {
  let d = 0;
  $('#plan').innerHTML = `<div class="band red top"><h1>Thirty days, one small thing a day</h1><p class="lead">Tick it when it is done. If you miss a day, do it tomorrow. Never two days in one. The site remembers your ticks, but only on the phone or computer where you made them, and Safari forgets them if you do not come for a week.</p>
    <div class="done"><p class="count"></p><div class="bar"><s></s></div></div></div>
  ${WEEKS.map(([t, c, days]) => `<div class="band ${c}"><h2>${t}</h2><ol class="days" start="${d + 1}">${days.map(([a, b]) => { d++; return `<li><label><input type="checkbox" data-day="d${d}" ${mine.done.includes('d' + d) ? 'checked' : ''}><i aria-hidden="true">${d}</i><span><b>${a}</b>${b ? ' ' + b : ''}</span></label></li>`; }).join('')}</ol></div>`).join('')}
  <div class="band sky"><h2>How many hours do you have?</h2><p class="lead">Be honest. A small week that you repeat is better than a big one that you do once.</p>
    <div class="hours"><label>Hours in a week <output></output><input type="range" min="3" max="30" value="8" id="hours"></label><p class="big-say" aria-live="polite"></p></div></div>
  <div class="band white"><h2>After the 30 days</h2><ol class="steps"><li><b>Until 1,000 followers</b><p>One idea, one look. You film with other people as often as you can. Money comes only from product videos that brands post themselves, and that is normal.</p></li><li><b>1,000 to 10,000</b><p>Open Telegram for the people who really like you. First paid posts, €70 to €240 each. Start one long video a month for YouTube, from the subject that worked best.</p></li><li><b>After 10,000</b><p>Raise the prices. Sell one small thing of your own: a guide, a lesson, a day of makeup. Say no to brands that do not fit, now you can.</p></li></ol></div>
  <div class="band pink"><h2>When it does not work</h2><dl class="flops">${FLOPS.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>
  <div class="band lemon" id="send"><h2>Tell Krikri what you chose</h2><p class="lead chosen"></p><button class="btn" data-send>Send my list</button><p class="small" role="status"></p><textarea class="brief" rows="6" readonly hidden aria-label="Your list"></textarea></div>`;
  const root = $('#plan'), hours = $('#hours');
  const count = () => {
    const n = mine.done.filter(x => /^d([1-9]|[12]\d|30)$/.test(x)).length, picks = mine.niches.map(id => byId(id).t);
    $('.count', root).textContent = n === 30 ? 'All 30. Now do it again with what you know.' : n ? `${n} of 30 done. Next: ${DAYS[DAYS.findIndex((_, i) => !mine.done.includes('d' + (i + 1)))][0]}` : 'Day 1 takes ten minutes.';
    $('.bar s', root).style.width = n / 30 * 100 + '%';
    $('.chosen', root).textContent = picks.length ? `You kept: ${picks.join(', ')}.` : 'You did not keep an idea yet. Tap the heart on the ones you like, then come back here.';
  };
  const week = () => {
    const h = +hours.value, w = weekFor(h);
    $('.hours output', root).textContent = h; hours.style.setProperty('--at', (h - 3) / 27 * 100 + '%');
    $('.big-say', root).innerHTML = `<b>${w.shorts} short ${w.shorts > 1 ? 'videos' : 'video'}</b>${w.together ? ', one of them with somebody' : ''}${w.long ? ', and one long video for YouTube every second week' : ''}. ${h < 6 ? 'Film the videos for two weeks on one Sunday. After that you only have to post.' : h < 16 ? 'Film everything on one day, cut on another.' : 'More than this and you will stop in March.'}`;
  };
  root.addEventListener('change', e => { if (e.target.dataset.day) flip('done', e.target.dataset.day); });
  hours.addEventListener('input', week);
  $('[data-send]', root).addEventListener('click', async () => {
    const picks = mine.niches.map(id => byId(id).t), say = $('#send [role=status]'), box = $('#send textarea');
    if (!picks.length) { say.textContent = 'Keep at least one idea first.'; return; }
    const text = `I want to try:\n${picks.map(p => '- ' + p).join('\n')}\n\nDays done: ${mine.done.length} of 30.\nWhen do we film?`;
    try {
      if (navigator.share) return await navigator.share({ text });
      const w = open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
      say.textContent = w === null ? 'WhatsApp opens in a new tab. If it does not, copy the text below.' : '';
    } catch (err) { if (err.name === 'AbortError') return; say.textContent = 'Copy the text below and send it.'; }
    box.value = text; box.hidden = false;
  });
  listeners.push(count); count(); week();
}
