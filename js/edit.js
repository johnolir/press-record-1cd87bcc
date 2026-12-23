/* editing with Claude: first lesson, prompts to copy, and a form that writes the whole request */
const LESSON = [
  [5, 'Film', 'Three sentences by the window. Make one mistake on purpose, so Claude has something to cut.', 'sky'],
  [3, 'Send', 'On the computer make a folder for this video, with a folder 1_RAW inside. AirDrop the video and put it there.', 'pink'],
  [4, 'Look', 'Prompt 1. Claude tells you what is in the folder.', 'white'],
  [4, 'Words', 'Prompt 3. Claude writes down everything you said, with the times.', 'white'],
  [4, 'Cut list', 'Prompt 4. You read the list and save one thing it wanted to throw away.', 'lemon'],
  [4, 'Cut', 'Prompt 5. The first real video comes out.', 'red'],
  [4, 'Change', 'Watch it. Ask for one change, in your own words.', 'lemon'],
  [2, 'Send', 'To one friend. Not to the internet yet.', 'pink'],
];
const PROMPTS = [
  ['Look first', 'Look at every video in 1_RAW. Do not change anything. Make a table with file name, length, size, vertical or horizontal, HDR or not, sound or no sound. Tell me in simple words if something is a problem.', 'You get a table and a warning if a clip will look grey or has no sound.'],
  ['Find the good moments', 'For each clip in 1_RAW save one still picture every 2 seconds in 2_WORK. Look at them. Tell me which clips are dark, blurry or have my face cut off, and give me the 5 best moments with the time.', 'It is good at finding technical problems. The prettiest moment, you choose.'],
  ['Write what I say', 'Write down every word I say in the video in 1_RAW, with the times. I speak Russian. Keep Russian letters and do not translate. Save it in 2_WORK/transcript.txt and list the words you are not sure about.', 'Always say which language you speak, or it can turn into bad English.'],
  ['Make a cut list', 'Read the transcript. Make a cut list. Remove silences longer than 0.5 seconds, false starts and repeated sentences. If I say a sentence twice, keep the last good one. Keep the pause before a joke. Show me each cut with the time and the reason. Do not cut yet.', 'You answer like to a person: “keep number 4”.'],
  ['Cut it', 'The list is OK. Make the video: vertical 1080x1920, 30 frames per second, normal colour, not HDR. Leave 0.1 seconds before and after each sentence. No transitions. Save it as 4_EXPORT/v1.mp4 and check the length and the sound.', 'Your first real video.'],
  ['Three beginnings', 'Make 3 versions of v1 that change only the first 3 seconds. A starts with the finished look. B starts with my strongest sentence, or with the strangest shot if nobody talks. C starts with a close-up of the eye. Save them as v2_A, v2_B and v2_C and write one line about each.', 'Here Claude saves you the most time. Post one, keep two.'],
  ['Add the text', 'Add subtitles to v2_A with HyperFrames. Use my transcript. 3 to 5 words at a time, white letters with a thin dark edge, never on my face, inside the area that Instagram, TikTok and YouTube do not cover. Show me 4 still pictures before you make the video.', 'HyperFrames is a tool that puts the text on the video. Krikri installs it once. If it takes too long, use the automatic captions in the app Edits or CapCut, and read every line.'],
  ['Colour', 'Take one still picture from v2_A. Make 4 versions: natural, a little brighter, warm, and dark luxury with deep blacks. Keep my skin and my lipstick realistic. Show me the 4 pictures side by side and wait for my choice.', 'You decide. Claude does not know the real colour of the lipstick.'],
  ['Sound', 'Make my voice clear and set the video to -14 LUFS without distortion. Remove steady background noise but keep my voice natural. If there is a song in 3_MUSIC, put it quietly under my voice. Make one version without music too.', 'Post the version without music, and add the song inside the app.'],
  ['Everything to post', 'Give me everything I need to post: 3 cover pictures 1080x1920 with my face and a title of maximum 5 words in the middle, a short text in Russian and in English, and YouTube chapters if the video is long. Then check the final file and list any problem.', 'Covers, texts, and a last check.'],
];
const WISH = {
  words: { ru: 'I speak Russian in the video.', en: 'I speak English in the video.', none: 'I do not speak in the video. There is no transcript, work with the pictures.' },
  mood: { cold: 'Cold and dry. Few cuts, long looks. Keep the silence after the last sentence.', fast: 'Fast. A new picture every 1 to 2 seconds, in the rhythm of the music in 3_MUSIC if there is one.', soft: 'Slow and close. Skin, hands, light. No text except the first sentence.' },
};

function showEdit() {
  const total = LESSON.reduce((s, l) => s + l[0], 0);
  $('#edit').innerHTML = `<div class="band white top"><h1>You film, Claude cuts</h1>
    <p class="lead">Claude works on the computer, in a folder. You write to it like to a person: “take out the part where I laugh”. It does not watch a video the way you do. It reads what you said and looks at pictures taken from the video. So it does the boring half, and the taste stays with you.</p>
    <div class="halves"><div class="sky"><h3>Leave it to Claude</h3><p>Cutting silences and mistakes. Turning everything vertical. Sound level. Subtitles. Three different beginnings. Covers, texts, translations. Finding the clip you lost.</p></div>
    <div class="pink"><h3>Keep it for you</h3><p>Which take is funny. When to wait. If the skin looks right. Which song. If this is a video you would send to a friend.</p></div></div></div>
  <div class="band lemon"><h2>First lesson, ${total} minutes</h2><p class="lead">Do it together with Krikri. He opens Claude and shows you where to write. Prompts are messages for Claude. They are ready at the bottom of this page, you only copy them. At the end there is one finished video of 15 seconds. It will not be good, and that is normal.</p>
    <ol class="lesson">${LESSON.map(([m, t, say, c]) => `<li class="${c}" style="--m:${m}"><b>${t}</b><i>${m} min</i><p>${say}</p></li>`).join('')}</ol></div>
  <div class="band white"><h2>One folder for each video</h2><p class="lead">Give the folder the date and the subject, and never touch what is in 1_RAW. It is the only thing Claude cannot make again.</p>
    <ul class="tree"><li><b>2026-12-28_nude-lipstick</b><ul><li><b>1_RAW</b><span>what comes from the phone. Nobody changes it</span></li><li><b>2_WORK</b><span>the words, the cut list, tests</span></li><li><b>3_MUSIC</b><span>songs, with a note where they come from</span></li><li><b>4_EXPORT</b><span>v1, v2, v3. Old versions stay</span></li><li><b>5_COVER</b><span>the pictures for the profile</span></li></ul></li></ul></div>
  <div class="band pink"><h2>Say what you want</h2><p class="lead">Choose four things and you get the request for a short video. Copy it. On the computer open Claude, choose the folder of your video, and paste it.</p>
    <form class="wish" onsubmit="return false"><label>Idea<select name="idea">${[...NICHES].sort((a, b) => mine.niches.includes(b.id) - mine.niches.includes(a.id)).map(n => `<option value="${n.id}">${n.t}</option>`).join('')}</select></label>
      <label>You speak<select name="words"><option value="none">not at all</option><option value="ru">Russian</option><option value="en">English</option></select></label>
      <label>Length<select name="long"><option>10</option><option selected>20</option><option>40</option><option>60</option></select></label>
      <label>Feeling<select name="mood"><option value="cold">cold and dry</option><option value="fast">fast</option><option value="soft">slow and close</option></select></label></form>
    <textarea class="brief" rows="15" readonly aria-label="Your request for Claude"></textarea><button class="btn" data-brief>Copy the request</button></div>
  <div class="band white"><h2>Ten prompts to copy</h2><p class="lead">This is the order for a video where you talk. Most days you need 3, 4, 5 and 6. If nobody talks in your video, skip 3 and 4: copy the request above, say yes to the list, then go to 6.</p>
    <ol class="prompts">${PROMPTS.map(([t, p, why], i) => `<li><details${i ? '' : ' open'}><summary>${t}</summary><blockquote>${p}</blockquote><p>${why}</p><button class="btn line" data-prompt="${i}">Copy</button></details></li>`).join('')}</ol>
    <p class="small">The part of Claude that works in folders needs the Pro plan, 20 dollars a month. For the last touch, the free app Edits from Instagram adds captions, a cover and music, and publishes. Cutting and captions with Claude need no label. A face, a voice or a place invented by AI does.</p></div>`;
  const form = $('.wish'), brief = $('.brief');
  const write = () => {
    const d = Object.fromEntries(new FormData(form)), n = byId(d.idea), all = n.shots.reduce((s, x) => s + x[0], 0);
    brief.value = `Cut a vertical video from the clips in 1_RAW. The idea: ${n.t}. ${n.line}

Language: ${WISH.words[d.words]}
Length: about ${d.long} seconds.
Feeling: ${WISH.mood[d.mood]}

The order I have in my head:
${n.shots.map(([s, , act], i) => `${i + 1}. about ${Math.max(1, Math.round(s / all * d.long))} s: ${act}`).join('\n')}

Rules:
- Never change or delete anything in 1_RAW.
- First show me the list of clips you want to use, with times, and wait for my yes.
- 1080x1920, 30 frames per second, normal colour, not HDR. No transitions.
- The first picture must already be interesting. No intro.
- Save it in 4_EXPORT as v1. If I ask for a change, make v2 and keep v1.
- If a shot is missing, tell me what to film. Do not invent it.`;
  };
  form.addEventListener('change', write); write();
  // ideas she keeps later also go to the top of the list
  listeners.push(() => { const s = form.idea, was = s.value; s.append(...[...s.options].sort((a, b) => mine.niches.includes(b.value) - mine.niches.includes(a.value))); s.value = was; });
  $('#edit').addEventListener('click', e => {
    if (e.target.matches('[data-brief]')) copy(brief.value, e.target);
    if (e.target.matches('[data-prompt]')) copy(PROMPTS[e.target.dataset.prompt][1], e.target);
  });
}
