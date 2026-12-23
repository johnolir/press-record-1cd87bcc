/* every formula of the site, with no page code, so it can be tested alone. All money in euros per month, before tax */
const USD = 1.069;
const SIZES = [0, 400, 1000, 5000, 10000, 25000, 50000, 100000, 250000];
const MONTH = {
  careful: [0, 0, 0, 30, 50, 200, 340, 580, 1290],
  normal: [35, 45, 70, 180, 325, 705, 1080, 1970, 3285], // for somebody who really looks for clients
  dream: [490, 490, 1400, 2710, 3740, 3740, 9350, 11670, 13790], // the best month a real person of this size has published
};
// between two known sizes we draw a straight line on a log scale of followers
const between = (xs, ys, x) => {
  const l = v => Math.log10(v + 100);
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (l(x) - l(xs[i - 1])) / (l(xs[i]) - l(xs[i - 1]));
  return ys[ys.length - 1];
};
const monthAt = (kind, followers) => between(SIZES, MONTH[kind], followers);

/* what one job pays, by size: under 3k, 3-10k, 10-50k, 50-100k followers */
const STEPS = [3000, 10000, 50000, 100000];
const stepOf = f => { const i = STEPS.findIndex(s => f < s); return i < 0 ? 3 : i; };
const PRICES = {
  bg: { reel: [70, 120, 200, 600], story: [28, 50, 75, 250], tiktok: [65, 110, 165, 300], video: [70, 120, 120, 250] },
  abroad: { reel: [234, 234, 374, 374], story: [47, 47, 150, 250], tiktok: [129, 129, 281, 281], video: [144, 144, 144, 144] },
};
const EXTRAS = { ads: 0.3, account: 0.3, rivals: 0.2 };
const jobPrice = ({ type, who, step, extras = [] }) => PRICES[who][type][step] * (1 + extras.reduce((s, e) => s + EXTRAS[e], 0));

const HOURS = { reel: 5, video: 5, sale: 0 };
const income = ({ followers, who, reels, videos, sales, price }) => {
  const step = stepOf(followers);
  // links: 25.8% of followers see a post, 8 posts, 0.5% click, 2% of them buy, basket 50 euros, 4% for her
  const parts = { reels: reels * PRICES[who].reel[step], videos: videos * PRICES[who].video[step], sales: sales * price * 0.9, links: followers * 0.258 * 8 * 0.005 * 0.02 * 50 * 0.04 };
  return { parts, total: Object.values(parts).reduce((a, b) => a + b, 0), hours: reels * HOURS.reel + videos * HOURS.video };
};

/* growth, month by month. perThousand = new followers for 1,000 views */
const PER_THOUSAND = { careful: 0.3, normal: 1, dream: 4 };
const usualViews = followers => between([500, 3000, 30000], [478, 2036, 6419], followers);
const grow = ({ start, reels, alone, collabs, collabViews, hits, perThousand, months }) => {
  const line = [start];
  for (let m = 0; m < months; m++) {
    const f = line[m], 
      // 7.7% of reels reach ten times the number of followers
      views = reels * 4.33 * (Math.max(alone, usualViews(f)) + 0.077 * 10 * f) + collabs * collabViews + hits / 12 * 300000;
    line.push(f + views / 1000 * perThousand);
  }
  return line;
};

/* YouTube, dollars for 1,000 long views, after YouTube's part: low, normal, high */
const RPM = {
  first: [1.14, 1.53, 3.46], lifestyle: [1.77, 2.98, 5.24], essays: [1.14, 2.31, 10.22], humour: [0.88, 2.43, 5.02], travel: [2.45, 2.96, 5.11], russian: [0.47, 1.39, 2.7],
};
const youtube = ({ topic, outside = 1, views, videos }) => RPM[topic].map(r => r / USD * outside * views * videos / 1000);
const monthsToHours = ({ views, videos, minutes }, hours = 8000) => hours * 60 / (views * videos * minutes);

/* closed Telegram channel: half of the buyers do not pay a second time, the service keeps 10% */
const club = ({ subs, join, price }) => { const members = Math.round(subs * join / 100); return { members, first: members * price * 0.9, second: Math.round(members / 2) * price * 0.9 }; };

/* Bulgaria 2027. income = what arrives in one month, the same every month */
const LOW_BASE = 660, HIGH_BASE = 2400, SOCIAL = 0.278;
const social = base => SOCIAL * Math.min(HIGH_BASE, Math.max(LOW_BASE, base));
const taxes = {
  freelancer: i => { const s = social(i * 0.75); return { social: s, tax: Math.max(0, i * 0.75 - s) * 0.1, other: 0 }; },
  trader: i => { const s = social(i * 0.9); return { social: s, tax: Math.max(0, i * 0.9 - s) * 0.15, other: i * 0.1 }; }, // 10% real costs
  company: i => { const profit = Math.max(0, i - 200); return { social: social(0), tax: profit * 0.145, other: 200 }; }, // accountant with VAT
};
const kept = (kind, i) => { const t = taxes[kind](i); return i - t.social - t.tax - t.other; };

/* how many of each thing make the amount she wants */
const backwards = (want, step) => ({
  videos: Math.ceil(want / PRICES.abroad.video[step]),
  reels: Math.ceil(want / PRICES.abroad.reel[step]),
  members: Math.ceil(want / (8 * 0.9)),
  guides: Math.ceil(want / (12 * 0.9)),
  views: want / (RPM.first[1] / USD) * 1000,
});
if (typeof module !== 'undefined') module.exports = { monthAt, MONTH, SIZES, income, grow, youtube, monthsToHours, club, kept, taxes, backwards, jobPrice, stepOf, PRICES, PER_THOUSAND };
