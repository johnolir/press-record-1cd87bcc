/* small sketches of what each woman does, made with our own pictures */
const mini = (src, text = '', cls = '') => `<span class="frame ${cls}"><img src="img/${src}.webp" alt="" loading="lazy">${text ? `<em lang="ru">${text}</em>` : ''}</span>`;
const MINIS = [
  mini('photo/style', 'как я стала красивее') + mini('clip/brushes', 'что подарить маме') + mini('photo/heels', 'бренды из Минска'),
  mini('shot/hand', '', 'c1') + mini('shot/hand', '', 'c1') + mini('shot/hand', '', 'c1'),
  mini('shot/face', 'she said no', 'c0') + mini('shot/face', 'she said no, in Russian', 'c0') + mini('shot/face', 'she said maybe. It was no', 'c0'),
  mini('shot/profile', '', 'black') + mini('clip/sea', '', 'black') + mini('shot/back', '', 'black'),
  mini('photo/style', '2,000') + mini('clip/couple', '354,000'),
  mini('clip/dark') + mini('photo/luxury', '', 'black') + mini('clip/mirrors'),
];
const drawMinis = () => $$('.take dt').forEach((dt, i) => dt.insertAdjacentHTML('beforeend', `<span class="minis" aria-hidden="true">${MINIS[i]}</span>`));
