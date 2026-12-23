/* the statue under a window you can move: 24 pictures around her, blended two by two */
const FRAMES = 24, frameCache = {};
const frame = (room, i) => {
  const k = `${room}-${String((i % FRAMES + FRAMES) % FRAMES).padStart(2, '0')}`;
  if (!frameCache[k]) { frameCache[k] = new Image(); frameCache[k].src = `img/light/${k}.webp`; }
  return frameCache[k];
};
class Relight {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.last = ''; }
  load(room, n = FRAMES) { return Promise.all(Array.from({ length: n }, (_, i) => frame(room, i).decode().catch(() => { /* a missing picture is skipped when drawing */ }))); }
  // turn: 0 = the window is in front of her, .25 = on the right, .5 = behind, .75 = on the left
  // dark: 0 = room lights on, 1 = room lights off
  draw(turn, dark = 0) {
    const pos = ((turn % 1) + 1) % 1 * FRAMES, i = Math.floor(pos), f = pos - i, key = pos.toFixed(2) + dark.toFixed(2);
    if (key === this.last) return;
    this.last = key;
    this.x.clearRect(0, 0, this.c.width, this.c.height);
    if (dark < 1) { this.put('on', i, 1); this.put('on', i + 1, f); }
    if (dark > 0) { this.put('off', i, dark); this.put('off', i + 1, dark * f); }
    this.x.globalAlpha = 1;
  }
  put(room, n, alpha) {
    if (!alpha) return;
    const im = frame(room, n);
    if (!im.complete || !im.naturalWidth) { this.last = ''; return; } // not here yet, draw again next time
    this.x.globalAlpha = alpha;
    this.x.drawImage(im, 0, 0, this.c.width, this.c.height);
  }
}
