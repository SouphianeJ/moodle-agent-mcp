// The teaser of MagicMood: 30 seconds, drawn on a 2D canvas of any size, as a pure function of the time in seconds.
// The words are in TEXT, the timing in SCENES. render.mjs turns it into files.
import { burst, clamp, createStage, halo, heroSparkles, loadImage, random, smooth, spark, wandTip, SOURCE_FRAME } from '/engine.js';

const TEXT = {
  open: ['Votre assistant IA,', 'dans Moodle.'],
  // Nominative use only (LOGOS.md): the assistants are named in words, never shown by their logos.
  plug: 'Fonctionne avec ChatGPT, Claude, Mistral Vibe…',
  plugTall: ['Fonctionne avec', 'ChatGPT, Claude,', 'Mistral Vibe…'],
  tiles: [['ChatGPT'], ['Claude'], ['Mistral', 'Vibe']],
  screen: 'Moodle',
  hello: {
    title: ['Demandez', 'avec vos mots.'],
    ask: ['« Crée un QCM à partir', 'de mon chapitre 3. »'],
    does: ['Questions tirées de vos supports', 'Un retour pour chaque réponse', 'Rangé dans votre banque de questions'],
  },
  thinking: {
    title: ['Révisez', 'en jouant.'],
    ask: ['« Fais-en un escape game', 'de révision. »'],
    does: ['Escape game, histoire, quiz chronométré', 'Jouable sur mobile', 'Noté si vous le voulez'],
  },
  magnifier: {
    title: ['Repérez', 'ce qui coince.'],
    ask: ['« Qu’est-ce que la classe', 'n’a pas compris ? »'],
    does: ['Les questions ratées', 'Les notions à reprendre', 'Les travaux manquants'],
  },
  security: {
    title: ['Gardez', 'la main.'],
    ask: ['« Prépare les relances,', 'je valide avant l’envoi. »'],
    does: ['Vos droits Moodle, jamais plus', 'Les messages attendent votre accord', 'Cours fermés à l’IA par défaut'],
  },
  end: ['Le plugin libre qui relie votre', 'assistant IA à vos cours Moodle.'],
  figures: (scenarios, tools) => `${scenarios} scénarios · ${tools} outils`,
  badge: 'Plugin Moodle libre · GPL v3',
  legal: ['ChatGPT, Claude, Mistral Vibe et Moodle sont des marques', 'de leurs propriétaires respectifs ; MagicMood en est indépendant.'],
};

const WHITE = '#fff';
const GOLD = '#FFC043';
const rise = (a, b, x) => 1 - (1 - clamp((x - a) / (b - a))) ** 3;
/** Like rise, going a little too far before it settles. */
const pop = (a, b, x) => {
  const u = clamp((x - a) / (b - a)) - 1;
  return 1 + 2.4 * u ** 3 + 1.4 * u ** 2;
};
const canvasOf = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

let A;
export async function load() {
  const stage = createStage();
  const poses = ['hello', 'thinking', 'magnifier', 'security'];
  const json = (path) => fetch(path).then((r) => r.json());
  const [desktop, mobile, plug, logo, stars, data, ...rest] = await Promise.all([
    stage.load('hero-desktop', '/kit/v6/home/hero-home-book-desktop-primary-3840x2160.webp', 'masks/mask-hero-desktop.png'),
    stage.load('hero-mobile', '/kit/v6/home/hero-home-book-mobile-1440x2560.webp', 'masks/mask-hero-mobile.png'),
    loadImage('plug/plug-blank-1672x941.webp'),
    loadImage('/kit/logos/lockup-light.svg'),
    json('/data/hero-stars.json'),
    json('/data/scenarios.json'),
    ...poses.map((n) => stage.load(n, `/kit/v6/mascot/mascot-${n}-transparent-2560x1440.webp`, `/public/brand/magicmood/motion/mask-${n}.png`, SOURCE_FRAME)),
  ]);
  await Promise.all(['700 40px Poppins', '600 40px Poppins'].map((f) => document.fonts.load(f)));
  // The sky behind the poses: the empty left side of the home scene, slightly out of focus.
  const sky = await loadImage('/kit/v6/home/hero-home-book-desktop-primary-3840x2160.webp');
  const crop = (x, y, w, h, W, H) => {
    const c = canvasOf(W, H);
    const g = c.getContext('2d');
    g.filter = 'blur(3px)';
    g.drawImage(sky, x, y, w, h, -8, -8, W + 16, H + 16);
    return c;
  };
  A = {
    stage, stars, plug, logo,
    figures: TEXT.figures(data.count, data.tools),
    scenes: { 'hero-desktop': desktop, 'hero-mobile': mobile },
    poses: Object.fromEntries(poses.map((n, i) => [n, rest[i]])),
    wide: crop(0, 1010, 1420, 799, 1920, 1080),
    tall: crop(0, 0, 1215, 2160, 1080, 1920),
  };
}

/* ---- Pieces ---- */

function cover(iw, ih, w, h, zoom, fx, fy) {
  const k = Math.max(w / iw, h / ih) * zoom;
  return [(w - iw * k) * fx, (h - ih * k) * fy, iw * k, ih * k];
}

/** Lines that rise one after the other, from the time `at`. */
function lines(g, list, x, y, size, t, at, { align = 'left', colours = [WHITE, GOLD], weight = 700, lead = 1.14 } = {}) {
  list.forEach((line, i) => {
    const u = rise(at + i * 0.16, at + i * 0.16 + 0.55, t);
    if (!u) return;
    g.save();
    Object.assign(g, { globalAlpha: u, font: `${weight} ${size}px Poppins`, textAlign: align, fillStyle: colours[i] ?? colours[0], shadowColor: 'rgba(33,8,70,.55)', shadowBlur: size * 0.35 });
    g.fillText(line, x, y + i * size * lead + (1 - u) * size * 0.6);
    g.restore();
  });
}

const widest = (g, list, font) => {
  g.font = font;
  return Math.max(...list.map((l) => g.measureText(l).width));
};

/** What the teacher asks: a white bubble, typed letter by letter, its tail towards the person who reads. */
function bubble(g, list, x, y, size, t, at) {
  if (t < at) return;
  g.save();
  const w = widest(g, list, `600 ${size}px Poppins`) + size * 1.8;
  const h = list.length * size * 1.35 + size * 1.1;
  const u = pop(at, at + 0.5, t);
  g.translate(x, y + h);
  g.scale(u, u);
  g.translate(-x, -y - h);
  Object.assign(g, { fillStyle: WHITE, shadowColor: 'rgba(33,8,70,.45)', shadowBlur: size, shadowOffsetY: size * 0.3 });
  g.beginPath();
  g.roundRect(x, y, w, h, [size * 0.9, size * 0.9, size * 0.9, size * 0.15]);
  g.fill();
  Object.assign(g, { shadowColor: 'transparent', fillStyle: '#32105F', textBaseline: 'middle' });
  let n = Math.floor(clamp((t - at - 0.2) / 0.7) * list.join('').length);
  list.forEach((line, i) => {
    g.fillText(line.slice(0, Math.max(n, 0)), x + size * 0.9, y + size * 0.55 + size * 1.35 * (i + 0.5));
    n -= line.length;
  });
  g.restore();
}

/** What the assistant does: dark labels with a gold star, one by one. */
function labels(g, list, x, y, size, t, at) {
  const font = `600 ${size}px Poppins`;
  list.forEach((label, i) => {
    const start = at + i * 0.32;
    const u = rise(start, start + 0.45, t);
    if (!u) return;
    const h = size * 2.1;
    const top = y + i * h * 1.2;
    const left = x - (1 - u) * size * 3;
    g.save();
    g.globalAlpha = u;
    g.fillStyle = 'rgba(33,8,70,.82)';
    g.beginPath();
    g.roundRect(left, top, widest(g, [label], font) + size * 3.4, h, h / 2);
    g.fill();
    g.fillStyle = WHITE;
    g.textBaseline = 'middle';
    g.fillText(label, left + size * 2.4, top + h * 0.53);
    g.restore();
    spark(g, [left + size * 1.3, top + h / 2], size * (0.95 + 0.9 * Math.sin(Math.PI * clamp((t - start) / 0.6))), u);
  });
}

function pill(g, text, x, y, size, alpha, { centre = false, fill = '#FF8A00', ink = '#241247' } = {}) {
  if (alpha <= 0) return;
  g.save();
  const w = widest(g, [text], `700 ${size}px Poppins`) + size * 2.2;
  const left = centre ? x - w / 2 : x;
  g.globalAlpha = alpha;
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(left, y + (1 - alpha) * size, w, size * 2.3, size * 1.15);
  g.fill();
  g.fillStyle = ink;
  g.textBaseline = 'middle';
  g.fillText(text, left + size * 1.1, y + (1 - alpha) * size + size * 1.21);
  g.restore();
}

function veil(g, w, h, tall, alpha) {
  const s = tall ? g.createLinearGradient(0, 0, 0, h * 0.42) : g.createLinearGradient(0, 0, w * 0.55, 0);
  s.addColorStop(0, `rgba(33,8,70,${alpha})`);
  s.addColorStop(1, 'rgba(33,8,70,0)');
  g.fillStyle = s;
  g.fillRect(0, 0, w, h);
}

function book(g, w, h, t, zoom) {
  const tall = h > w;
  const scene = tall ? 'hero-mobile' : 'hero-desktop';
  const box = tall ? cover(9, 16, w, h, zoom, 0.5, 0.5) : cover(16, 9, w, h, zoom, 0.8, 0.5);
  g.drawImage(A.stage.draw(A.scenes[scene], w, h, t, [-box[0] / box[2], -box[1] / box[3], w / box[2], h / box[3]]), 0, 0);
  return { scene, box, tall };
}

/* ---- Scenes ---- */

/** A dark night: the wand lights up and the scene appears. */
function opening(g, w, h, t) {
  const { scene, box, tall } = book(g, w, h, t, 1.14 - 0.12 * smooth(0, 3.4, t));
  const tip = wandTip(scene, box, t, false);
  const light = smooth(0.75, 1.75, t);
  if (light < 1) {
    const r = light * Math.hypot(w, h) * 1.25;
    const dark = g.createRadialGradient(...tip, r * 0.55, ...tip, r + 1);
    dark.addColorStop(0, 'rgba(14,3,36,0)');
    dark.addColorStop(1, 'rgba(14,3,36,.93)');
    g.fillStyle = dark;
    g.fillRect(0, 0, w, h);
  }
  heroSparkles(g, scene, box, t, A.stars[scene], { power: smooth(0.9, 1.5, t) });
  const s = Math.min(w, h);
  spark(g, tip, s * 0.05 * (1 + 0.5 * Math.sin(t * 22)) * smooth(0.15, 0.5, t), 1 - smooth(1, 1.3, t));
  const flash = smooth(0.68, 0.8, t) * (1 - smooth(0.8, 1.6, t));
  spark(g, tip, s * 0.9 * flash, flash, 'warm', 'glow');
  spark(g, tip, s * 0.36 * flash, flash);
  burst(g, tip, s * 0.6, (t - 0.75) / 1.3, 34);
  veil(g, w, h, tall, 0.75 * light);
  if (tall) lines(g, TEXT.open, w / 2, h * 0.17, w * 0.088, t, 1.35, { align: 'center' });
  else lines(g, TEXT.open, w * 0.06, h * 0.4, w * 0.047, t, 1.35);
}

/* The picture of the cables, in pixels of its 1536 x 864 preview: where the names go, and the way of the light. */
const TILES = [[156, 190], [127, 381], [150, 573]];
const SCREEN = [1248, 380];
const PLUG = [990, 424];
const CABLES = [
  [[275, 206], [330, 238], [372, 298], [400, 370], [440, 444]],
  [[242, 386], [318, 384], [382, 408], [440, 448]],
  [[265, 574], [318, 548], [360, 496], [420, 466], [446, 462]],
];
const TRUNK = [[470, 512], [520, 558], [610, 586], [700, 590], [790, 568], [850, 528], [885, 470], [915, 436], [990, 424]];

function along(points, u) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let d = clamp(u) * lengths.reduce((a, b) => a + b, 0);
  let i = 0;
  while (i < lengths.length - 1 && d > lengths[i]) d -= lengths[i++];
  const k = d / lengths[i];
  return [0, 1].map((n) => points[i][n] + (points[i + 1][n] - points[i][n]) * k);
}

/** The mascot plugs the assistants into Moodle. `box` is where the picture goes; also used alone, for the still image. */
function cables(g, box, t) {
  const k = box[2] / 1536;
  const at = ([x, y]) => [box[0] + x * k, box[1] + y * k];
  g.drawImage(A.plug, ...box);
  /** A name, in words, centred on its tile or on the screen. */
  const name = (list, p, size, u) => {
    if (u <= 0) return;
    const [x, y] = at(p);
    const s = size * k * u;
    g.save();
    Object.assign(g, { font: `700 ${s}px Poppins`, fillStyle: '#32105F', textAlign: 'center', textBaseline: 'middle' });
    list.forEach((line, i) => g.fillText(line, x, y + (i - (list.length - 1) / 2) * s * 1.1));
    g.restore();
  };
  TILES.forEach((p, i) => {
    name(TEXT.tiles[i], p, 30, pop(0.45 + i * 0.2, 0.95 + i * 0.2, t));
    burst(g, at(p), 150 * k, (t - 0.5 - i * 0.2) / 0.8, 14);
  });
  const light = (points, u) => {
    for (let n = 0; n < 9; n++) {
      const v = u - n * 0.02;
      if (v > 0 && v < 1) spark(g, at(along(points, v)), (n ? 26 - n * 2 : 40) * k, 0.95 - n * 0.09, 'warm', n ? 'dot' : 'star');
    }
  };
  CABLES.forEach((points, i) => {
    for (let n = 0; n < 5; n++) light(points, (t - 1 - i * 0.13 - n * 0.8) / 0.5);
  });
  for (let n = 0; n < 5; n++) light(TRUNK, (t - 1.5 - n * 0.8) / 0.65);
  const on = smooth(2.05, 2.3, t);
  spark(g, at(PLUG), 190 * k * on * (1 + 0.12 * Math.sin(t * 9)), 0.55 * on, 'gold', 'glow');
  spark(g, at(SCREEN), 420 * k * on, 0.35 * on * (1 - smooth(2.3, 3.2, t)), 'warm', 'glow');
  name([TEXT.screen], SCREEN, 74, pop(2.05, 2.6, t));
  burst(g, at(PLUG), 190 * k, (t - 2.05) / 1, 24);
  burst(g, at(SCREEN), 330 * k, (t - 2.1) / 1.2, 34);
}

function plugging(g, w, h, t) {
  const size = [A.plug.width, A.plug.height];
  if (h > w) {
    g.drawImage(A.tall, ...cover(1080, 1920, w, h, 1.1, 0.5 + 0.02 * t, 0.9));
    // The camera goes from the assistants to Moodle with the light, then steps back to show the whole picture.
    const back = smooth(3, 3.7, t);
    const W = w * (1.75 - 0.75 * back);
    const H = (W * size[1]) / size[0];
    const view = canvasOf(w, Math.round(H));
    const v = view.getContext('2d');
    cables(v, [(w - W) * smooth(1.35, 2.2, t), 0, W, H], t);
    // Its edges melt into the sky.
    v.globalCompositeOperation = 'destination-in';
    const edge = v.createLinearGradient(0, 0, 0, H);
    [[0, 0], [0.12, 1], [0.86, 1], [1, 0]].forEach(([p, a]) => edge.addColorStop(p, `rgba(0,0,0,${a})`));
    v.fillStyle = edge;
    v.fillRect(0, 0, w, H);
    g.drawImage(view, 0, h * 0.56 - H / 2);
    lines(g, TEXT.plugTall, w / 2, h * 0.16, w * 0.078, t, 0.3, { align: 'center', colours: [GOLD, WHITE, WHITE] });
  } else {
    cables(g, cover(...size, w, h, 1 + 0.035 * smooth(0, 5, t), 0.5, 0.5), t);
    pill(g, TEXT.plug, w / 2, h * 0.885, w * 0.021, rise(0.5, 1, t), { centre: true, fill: 'rgba(33,8,70,.9)', ink: WHITE });
  }
}

/** A pose of the mascot on the clouds, a request, and what the assistant does with it. */
function act(name) {
  const { title, ask, does } = TEXT[name];
  return (g, w, h, t) => {
    const tall = h > w;
    const sky = tall ? A.tall : A.wide;
    g.drawImage(sky, ...cover(sky.width, sky.height, w, h, 1.1, 0.5 + 0.03 * t, 0.9 - 0.05 * t));
    const shade = g.createLinearGradient(0, 0, 0, h);
    shade.addColorStop(0, 'rgba(33,8,70,.55)');
    shade.addColorStop(0.7, 'rgba(33,8,70,.1)');
    g.fillStyle = shade;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) {
      spark(g, [w * random(i, 41), h * 0.6 * random(i, 42)], Math.min(w, h) * (0.006 + 0.016 * random(i, 43)), Math.max(0, Math.sin(t * 2.5 + i * 1.7)) ** 2 * 0.8, i % 3 ? 'white' : 'gold');
    }
    const S = tall ? w * 0.86 : h * 0.9;
    const x = tall ? w * 0.5 : w * 0.74;
    const y = tall ? h * 0.975 : h * 0.985;
    const enter = pop(0.1, 0.65, t);
    const v = clamp((t - 0.35) / 0.5);
    const squash = 1 + 0.1 * Math.sin(v * Math.PI * 2) * (1 - v);
    spark(g, [x, y - S * 0.5], S * 0.72, 0.5 * enter, 'lilac', 'glow');
    g.fillStyle = 'rgba(33,8,70,.35)';
    g.beginPath();
    g.ellipse(x, y - S * 0.05, S * 0.27 * Math.max(enter, 0), S * 0.03, 0, 0, 7);
    g.fill();
    halo(g, [x - S / 2, y - S], S, t, smooth(0.5, 0.9, t));
    burst(g, [x, y - S * 0.5], S * 0.75, (t - 0.12) / 1.1, 34);
    g.save();
    g.translate(x, y + (1 - enter) * S * 0.5);
    g.scale(1 / squash, squash);
    g.globalAlpha = smooth(0.08, 0.25, t);
    const wave = name === 'hello' ? smooth(0.4, 0.8, t) * (1 - smooth(3.4, 4, t)) : undefined;
    g.drawImage(A.stage.draw(A.poses[name], S * 1.12, S * 1.12, t + 0.15, [-0.06, -0.06, 1.12, 1.12], wave), -S * 0.56, -S * 1.06);
    g.restore();
    if (tall) {
      const s = w * 0.045;
      const left = w * 0.075;
      lines(g, title, left, h * 0.095, w * 0.088, t, 0.15);
      bubble(g, ask, left, h * 0.18, s, t, 0.45);
      labels(g, does, left, h * 0.285, s * 0.86, t, 1.6);
    } else {
      lines(g, title, w * 0.06, h * 0.2, w * 0.047, t, 0.15);
      bubble(g, ask, w * 0.06, h * 0.37, w * 0.022, t, 0.45);
      labels(g, does, w * 0.06, h * 0.61, w * 0.0185, t, 1.6);
    }
  };
}

function ending(g, w, h, t) {
  const { scene, box, tall } = book(g, w, h, t + 1, 1 + 0.05 * smooth(0, 5, t));
  heroSparkles(g, scene, box, t + 1, A.stars[scene]);
  veil(g, w, h, tall, 0.9);
  const lw = tall ? w * 0.74 : w * 0.36;
  const lh = (lw * A.logo.height) / A.logo.width;
  const x = tall ? (w - lw) / 2 : w * 0.05;
  const y = tall ? h * 0.075 : h * 0.22;
  const u = pop(0.25, 0.8, t);
  g.save();
  g.globalAlpha = smooth(0.25, 0.45, t);
  g.translate(x + lw / 2, y + lh / 2);
  g.scale(u, u);
  g.drawImage(A.logo, -lw / 2, -lh / 2, lw, lh);
  g.restore();
  burst(g, [x + lw * 0.3, y + lh / 2], lw * 0.5, (t - 0.35) / 1.1, 24);
  const s = w * (tall ? 0.05 : 0.024);
  const X = tall ? w / 2 : w * 0.062;
  const align = tall ? 'center' : 'left';
  lines(g, TEXT.end, X, y + lh + s * 1.9, s, t, 0.7, { align, weight: 600, lead: 1.35, colours: [WHITE] });
  lines(g, [A.figures], X, y + lh + s * 5.1, s * 1.1, t, 1.1, { align, colours: [GOLD] });
  pill(g, TEXT.badge, X, y + lh + s * 6.1, s * 0.86, rise(1.4, 1.9, t), { centre: tall });
  // The notice of the trade marks (LOGOS.md), readable to the end.
  lines(g, TEXT.legal, tall ? w / 2 : w * 0.05, h * (tall ? 0.915 : 0.9), w * (tall ? 0.021 : 0.0135), t, 1.6, { align: tall ? 'center' : 'left', weight: 600, lead: 1.35, colours: [WHITE] });
}

const SCENES = [
  [0, opening],
  [3.4, plugging],
  [8.1, act('hello')],
  [12.4, act('thinking')],
  [16.7, act('magnifier')],
  [21, act('security')],
  [25.3, ending],
];
export const DURATION = 30;
const WIPE = 0.32;

/** The picture of the cables with the names of the assistants, everything plugged in. */
export function still(g, w, h) {
  cables(g, [0, 0, w, h], 3.62);
}

let next;
export function draw(g, w, h, time) {
  const i = SCENES.findLastIndex(([start]) => time >= start);
  SCENES[i][1](g, w, h, time - SCENES[i][0]);
  const after = SCENES[i + 1];
  if (!after || time <= after[0] - WIPE) return;
  // From one scene to the next: the slash of the logo crosses the screen.
  if (next?.width !== w || next.height !== h) next = canvasOf(w, h);
  after[1](next.getContext('2d'), w, h, 0);
  const slope = h * 0.36;
  const half = Math.max(w, h) * 0.12;
  const x = (w + slope + half * 2) * smooth(0, 1, (time - after[0] + WIPE) / WIPE) - half;
  const quad = (a, b) => {
    g.beginPath();
    g.moveTo(a, 0);
    g.lineTo(b, 0);
    g.lineTo(b - slope, h);
    g.lineTo(a - slope, h);
    g.closePath();
  };
  g.save();
  quad(-w, x);
  g.clip();
  g.drawImage(next, 0, 0);
  g.restore();
  const slash = g.createLinearGradient(0, 0, 0, h);
  [[0, '#FFB62E'], [0.45, '#FF8A00'], [0.77, '#F34CC8'], [1, '#9E4FFF']].forEach((stop) => slash.addColorStop(...stop));
  g.fillStyle = slash;
  quad(x - half, x + half);
  g.fill();
  for (let n = 0; n < 22; n++) {
    const v = random(n, 60);
    spark(g, [x - slope * v + half * (1 + 1.5 * (random(n, 61) - 0.6)), h * v], h * (0.012 + 0.035 * random(n, 62)), 0.9, 'warm');
  }
}

/** A loop of one illustration alone: a pose on a transparent ground, or the home scene with its sparkles only. */
export function loop(g, name, w, h, t) {
  g.clearRect(0, 0, w, h);
  if (name === 'home') {
    const scene = h > w ? 'hero-mobile' : 'hero-desktop';
    g.drawImage(A.stage.draw(A.scenes[scene], w, h, 0), 0, 0);
    heroSparkles(g, scene, [0, 0, w, h], t, A.stars[scene]);
    return;
  }
  halo(g, [0, 0], w, t);
  g.drawImage(A.stage.draw(A.poses[name], w, h, t, [-0.06, -0.06, 1.12, 1.12]), 0, 0);
}
