/**
 * The motion of the MagicMood illustrations. Nothing is redrawn: a WebGL shader bends the existing images (head, tassel,
 * arm, cape, eyelids) and a 2D canvas adds sparkles. Everything is a pure function of the time `t`, in seconds, and loops
 * every LOOP seconds, so the same code runs live on the site (components/MascotMotion.tsx, HeroSparkles.tsx) and renders
 * the teaser frame by frame (design/magicmood/motion/).
 */
export const LOOP = 6;

export type Point = [number, number];
/** x, y, width, height. */
export type Box = [number, number, number, number];
export type PoseName = 'hello' | 'thinking' | 'magnifier' | 'security';
export type SceneName = 'hero-desktop' | 'hero-mobile';
/** x and y from 0 to 1, brightness from 0 to 1, 1 when the star is gold. */
export type Star = [number, number, number, number];
type Colour = 'gold' | 'warm' | 'lilac' | 'white';
type Shape = 'star' | 'dot' | 'glow';

type Rig = { head: Point; tassel: Point; arm: Point; foot: number; eyes: [Point, Point]; tilt: number };

const W = (2 * Math.PI) / LOOP;
const RAD = Math.PI / 180;
const { sin, cos } = Math;

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a: number, b: number, x: number) => {
  const u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
const fract = (x: number) => x - Math.floor(x);
/** A repeatable random number, from 0 to 1. */
export const random = (i: number, k = 0) => fract(sin(i * 127.1 + k * 311.7 + 7.3) * 43758.5453);

/*
 * The joints, in pixels of the illustrations seen at 1400 x 788. The engine counts in heights of the image; a pose is a
 * square cut in the middle of its 16/9 source (from x = 306.25). masks.py draws the matching masks.
 */
const POSES: Record<PoseName, Rig> = {
  hello: { head: [665, 400], tassel: [932, 225], arm: [522, 405], foot: 760, eyes: [[607, 266], [726, 287]], tilt: 10 },
  thinking: { head: [650, 400], tassel: [937, 225], arm: [0, 0], foot: 760, eyes: [[600, 260], [715, 285]], tilt: 11 },
  magnifier: { head: [640, 420], tassel: [945, 238], arm: [0, 0], foot: 765, eyes: [[584, 288], [692, 311]], tilt: 11 },
  security: { head: [700, 385], tassel: [942, 217], arm: [0, 0], foot: 740, eyes: [[624, 254], [742, 273]], tilt: 10 },
};
const HERO: Rig = { head: [1020, 385], tassel: [1245, 240], arm: [912, 395], foot: 640, eyes: [[960, 272], [1043, 294]], tilt: 15 };
const WAND: Point = [790, 192];
const BOOK: Point = [920, 590];
const ORBIT: Point[][] = [
  [[905, 335], [820, 343], [745, 358], [690, 387], [678, 415], [705, 447], [770, 470], [835, 490], [878, 518]],
  [[1225, 537], [1290, 510], [1345, 470], [1366, 430], [1345, 396], [1290, 380], [1220, 381]],
  [[1172, 150], [1240, 139], [1300, 150], [1327, 176], [1312, 205], [1275, 228]],
];

const UNITS: Record<'pose' | SceneName, (p: Point) => Point> = {
  pose: ([x, y]) => [(x - 306.25) / 787.5, y / 787.5],
  'hero-desktop': ([x, y]) => [x / 787.5, y / 787.5],
  // The portrait scene shows the same character, 0.92 times as large.
  'hero-mobile': ([x, y]) => [((x - 988) * 0.92 + 417) / 1400, ((y - 415) * 0.92 + 875) / 1400],
};

/** Where the square of a pose sits in its image: x, y, width, height, from 0 to 1. */
export const SOURCE_FRAME: Box = [0.21875, 0, 0.5625, 1];

const VERTEX = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}';
/*
 * For each pixel of the result, find the point of the illustration to show. The mask image holds two pictures of three
 * channels: above, arm, tassel, cape; below, head, prop (thought bubbles, or the clouds of the scene), glow.
 */
const FRAGMENT = `precision highp float;
varying vec2 v;
uniform sampler2D img,msk;
uniform vec4 view,frame;
uniform float asp,t,foot,breath,lean,tilt,blink,es,cape,prop,glow,sheen,hero;
uniform vec2 pHead,pTassel,pArm,eye1,eye2;
uniform vec3 ang;
vec3 mask(vec2 q,float row){vec2 p=clamp(q/vec2(asp,1.),.003,.997);return texture2D(msk,vec2(p.x,(p.y+row)*.5)).rgb;}
vec2 turn(vec2 q,vec2 c,float a){float s=sin(a),k=cos(a);q-=c;return c+vec2(k*q.x+s*q.y,-s*q.x+k*q.y);}
vec4 pick(vec2 q){
  vec2 p=frame.xy+q/vec2(asp,1.)*frame.zw;
  if(hero>.5)return texture2D(img,p);
  if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return vec4(0.);
  vec4 c=texture2D(img,p);float a=max(0.,(c.a-.1)/.9);
  return c*(a/max(c.a,.001)); // drops the faint halo around the cut-out
}
vec2 lid(vec2 q,vec2 c){
  vec2 u=vec2(cos(tilt),sin(tilt)),n=vec2(-u.y,u.x),r=q-c;
  float a=dot(r,u),b=dot(r,n),H=.046*es;
  if(abs(b)>H)return q;
  float k=mix(1.,blink,1.-smoothstep(.040*es,.050*es,abs(a)));
  return c+u*a+n*sign(b)*min(abs(b)/k,H);
}
void main(){
  vec2 q=(view.xy+v*view.zw)*vec2(asp,1.);
  q.y=foot+(q.y-foot)/(1.+breath*step(q.y,foot));
  q.x-=lean*max(foot-q.y,0.);
  q=turn(q,pHead,ang.x*mask(q,1.).r);
  vec3 a=mask(q,0.);
  vec2 qT=q,qA=q;float oT=0.,oA=0.,keep=1.;
  if(hero>.5){q=turn(q,pTassel,ang.y*a.g);q=turn(q,pArm,ang.z*a.r);}
  else{ // the tassel and the arm are jointed layers: taken out of the body, then laid over it, turned
    qT=turn(q,pTassel,ang.y*smoothstep(.008,.075,distance(q,pTassel)));oT=mask(qT,0.).g;
    qA=turn(q,pArm,ang.z*smoothstep(.05,.13,distance(q,pArm)));oA=mask(qA,0.).r;
    keep=(1.-smoothstep(.85,1.,a.g))*(1.-smoothstep(.85,1.,a.r));
  }
  a=mask(q,0.);float pr=mask(q,1.).g;
  q.y+=cape*a.b*sin(q.x*17.-t*2.0944);
  q.x+=cape*.5*a.b*sin(q.y*14.-t*2.0944+1.);
  if(hero>.5){q.x+=prop*pr*sin(q.y*9.+t*1.0472);q.y+=prop*.7*pr*sin(q.x*7.-t*1.0472);}
  else q+=pr*prop*vec2(.4*sin(t*1.0472),sin(t*2.0944));
  q=lid(lid(q,eye1),eye2);
  vec4 c=pick(q)*keep;
  if(hero<.5){vec4 k=pick(qT)*oT;c=c*(1.-k.a)+k;k=pick(qA)*oA;c=c*(1.-k.a)+k;}
  float g=mask(q,1.).b;
  c.rgb+=c.rgb*glow*g;
  if(hero<.5)c.rgb+=c.a*g*.55*exp(-pow((q.x+q.y*.45-sheen)*16.,2.));
  gl_FragColor=c;
}`;

type Uniforms = Record<'breath' | 'lean' | 'blink' | 'cape' | 'prop' | 'glow' | 'sheen', number>;

/** The pose at the time t. `wave` forces the greeting of the arm, from 0 to 1. */
function pose(name: PoseName | SceneName, t: number, wave?: number): Uniforms & { head: number; tassel: number; arm: number } {
  const hero = name.startsWith('hero');
  const T = fract(t / LOOP) * LOOP;
  let blink = 1;
  for (const c of [1.9, 4.6]) blink = Math.min(blink, 1 - 0.74 * Math.exp(-(((T - c) / 0.075) ** 2)));
  let arm = hero ? 2.6 * sin(W * t) : 0;
  if (name === 'hello') arm = -(wave ?? smooth(0.3, 0.8, T) * (1 - smooth(3.3, 3.9, T))) * (3 + 13 * sin(3 * Math.PI * T - 1));
  return {
    arm,
    blink,
    head: (hero ? 1.5 : 2) * sin(W * t + 0.5),
    tassel: 8 * sin(2 * W * t - 0.6) + 3 * sin(3 * W * t),
    breath: hero ? 0 : 0.007 * sin(2 * W * t),
    lean: hero ? 0 : 0.012 * sin(W * t),
    cape: hero ? 0.006 : 0.011,
    prop: hero ? 0.005 : 0.012,
    glow: hero ? 0.1 + 0.12 * sin(2 * W * t) + 0.05 * sin(5 * W * t) : 0,
    sheen: hero ? -1 : 1.3 * smooth(2.6, 3.9, T),
  };
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(src));
    image.src = src;
  });
}

export type Puppet = { name: PoseName | SceneName; ratio: number; image: WebGLTexture; mask: WebGLTexture; frame: Box };

/**
 * A WebGL canvas that draws the animated illustrations. Throws when the browser has no WebGL. Give it the canvas of the
 * page to draw there directly: copying a WebGL image into a 2D canvas reads it back from the GPU at every image.
 */
export function createStage(canvas = document.createElement('canvas')) {
  const context = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!context) throw new Error('no WebGL');
  const gl = context;
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) throw new Error('no shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'shader');
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const places = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
    return places.get(name) ?? null;
  };
  const texture = (image: HTMLImageElement, premultiply: boolean) => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  };

  /** `frame` places the square of a pose in the image given; the whole image for a scene. */
  async function load(name: PoseName | SceneName, image: string, mask: string, frame: Box = [0, 0, 1, 1]): Promise<Puppet> {
    const [i, m] = await Promise.all([loadImage(image), loadImage(mask)]);
    return { name, ratio: (i.width * frame[2]) / (i.height * frame[3]), image: texture(i, true), mask: texture(m, false), frame };
  }

  /** Draws the part `view` of the illustration (0 to 1) and returns the canvas: show it, or copy it before the next call. */
  function draw(p: Puppet, width: number, height: number, t: number, view: Box = [0, 0, 1, 1], wave?: number) {
    const w = Math.round(width);
    const h = Math.round(height);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const scene = p.name.startsWith('hero');
    const rig = scene ? HERO : POSES[p.name as PoseName];
    const units = UNITS[scene ? (p.name as SceneName) : 'pose'];
    const { head, tassel, arm, ...rest } = pose(p.name, t, wave);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, p.image);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, p.mask);
    gl.uniform1i(at('img'), 0);
    gl.uniform1i(at('msk'), 1);
    gl.uniform4f(at('view'), ...view);
    gl.uniform4f(at('frame'), ...p.frame);
    gl.uniform3f(at('ang'), head * RAD, tassel * RAD, arm * RAD);
    const values = {
      ...rest,
      asp: p.ratio,
      t: t % LOOP,
      foot: units([0, rig.foot])[1],
      tilt: rig.tilt * RAD,
      hero: scene ? 1 : 0,
      es: scene ? 0.8 * (units([0, 788])[1] - units([0, 0])[1]) : 1,
    };
    for (const [name, value] of Object.entries(values)) gl.uniform1f(at(name), value);
    const points = { pHead: rig.head, pTassel: rig.tassel, pArm: rig.arm, eye1: rig.eyes[0], eye2: rig.eyes[1] };
    for (const [name, point] of Object.entries(points)) gl.uniform2f(at(name), ...units(point));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return canvas;
  }
  return { load, draw };
}

/* ---- Sparkles, on a 2D canvas ---- */

const COLOURS: Record<Colour, string> = { gold: '255,176,48', warm: '255,214,120', lilac: '186,150,255', white: '226,214,255' };
const sprites = new Map<string, HTMLCanvasElement>();

function sprite(colour: Colour, shape: Shape) {
  const key = colour + shape;
  const known = sprites.get(key);
  if (known) return known;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const g = canvas.getContext('2d') as CanvasRenderingContext2D;
  const rgb = COLOURS[colour];
  g.scale(2, 2);
  const halo = g.createRadialGradient(64, 64, 0, 64, 64, shape === 'star' ? 26 : 60);
  halo.addColorStop(0, `rgba(${rgb},${shape === 'star' ? 0.7 : 0.95})`);
  halo.addColorStop(0.35, `rgba(${rgb},.22)`);
  halo.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = halo;
  g.fillRect(0, 0, 128, 128);
  g.translate(64, 64);
  if (shape === 'star') {
    g.beginPath();
    for (let i = 0; i < 4; i++) {
      g.rotate(Math.PI / 2);
      g.moveTo(0, -60);
      g.bezierCurveTo(1.5, -7, 7, -1.5, 60, 0);
      g.lineTo(0, 0);
    }
    const fill = g.createRadialGradient(0, 0, 0, 0, 0, 60);
    fill.addColorStop(0, '#fff');
    fill.addColorStop(0.3, `rgb(${rgb})`);
    fill.addColorStop(1, `rgba(${rgb},.2)`);
    g.fillStyle = fill;
    g.fill();
  } else if (shape === 'dot') {
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(0, 0, 9, 0, 7);
    g.fill();
  }
  sprites.set(key, canvas);
  return canvas;
}

export function spark(g: CanvasRenderingContext2D, [x, y]: Point, size: number, alpha: number, colour: Colour = 'gold', shape: Shape = 'star') {
  if (alpha <= 0.01 || size <= 0.3) return;
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.globalAlpha = Math.min(alpha, 1);
  g.drawImage(sprite(colour, shape), x - size, y - size, 2 * size, 2 * size);
  g.restore();
}

/** The point at u (0 to 1) of a smooth curve through the points. */
function along(points: Point[], u: number): Point {
  const last = points.length - 1;
  const i = Math.min(Math.floor(u * last), last - 1);
  const f = u * last - i;
  const [a, b, c, d] = [points[Math.max(i - 1, 0)], points[i], points[i + 1], points[Math.min(i + 2, last)]];
  const axis = (k: 0 | 1) =>
    0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3);
  return [axis(0), axis(1)];
}

/** Where the star of the wand is, in the scene drawn in `box`. `still`: the character does not move. */
export function wandTip(scene: SceneName, [X, Y, , H]: Box, t: number, still: boolean): Point {
  const a = still ? 0 : pose(scene, t).arm * RAD;
  const [dx, dy] = [WAND[0] - HERO.arm[0], WAND[1] - HERO.arm[1]];
  const [x, y] = UNITS[scene]([HERO.arm[0] + cos(a) * dx - sin(a) * dy, HERO.arm[1] + sin(a) * dx + cos(a) * dy]);
  return [X + x * H, Y + y * H];
}

/**
 * The sparkles of the home scene: stars, wand, dust of the book, light along the orbit. `box` is the whole image. `clear`
 * gives, for a sparkle of a given radius, a factor of its opacity (0 to 1): the site fades the sparkles near its text.
 */
export function heroSparkles(
  g: CanvasRenderingContext2D,
  scene: SceneName,
  box: Box,
  t: number,
  stars: Star[],
  { still = false, power = 1, clear }: { still?: boolean; power?: number; clear?: (p: Point, size: number) => number } = {},
) {
  const put = (p: Point, size: number, alpha: number, colour?: Colour, shape?: Shape) =>
    spark(g, p, size, clear ? alpha * clear(p, size) : alpha, colour, shape);
  const [X, Y, width, H] = box;
  const units = UNITS[scene];
  const at = (p: Point): Point => {
    const [x, y] = units(p);
    return [X + x * H, Y + y * H];
  };
  const s = ((units([0, 788])[1] - units([0, 0])[1]) * H) / 788;
  stars.forEach(([x, y, light, gold], i) => {
    const turns = 1 + Math.floor(random(i) * 3);
    const b = Math.max(0, sin(W * turns * t + random(i, 1) * 6.28)) ** 3;
    put([X + x * width, Y + y * H], (7 + 24 * light) * s * (0.5 + 0.6 * b), 0.9 * b, gold ? 'gold' : 'white');
  });
  const [wx, wy] = wandTip(scene, box, t, still);
  const pulse = sin(3 * W * t);
  put([wx, wy], (150 + 22 * pulse) * s, 0.3 * power * (1 + 0.4 * pulse), 'gold', 'glow');
  for (let i = 0; i < 30; i++) {
    const u = fract(t / 3 + random(i, 2));
    const a = random(i, 3) * 6.28;
    const r = (35 + 110 * random(i, 4)) * (1 - (1 - u) ** 2) * s;
    const size = (5 + 11 * random(i, 5)) * s * (1 - u * 0.6);
    put([wx + cos(a) * r, wy + sin(a) * r + 70 * u * u * s], size, power * sin(Math.PI * u), i % 3 ? 'gold' : 'warm', i % 2 ? 'star' : 'dot');
  }
  for (let i = 0; i < 26; i++) {
    const u = fract((t / LOOP) * (1 + (i % 2)) + random(i, 6));
    const x = BOOK[0] + (random(i, 7) - 0.5) * 420 + 18 * sin(6.28 * (u + random(i, 8)));
    const p = at([x, BOOK[1] - 60 - 330 * u]);
    put(p, (3 + 8 * random(i, 9)) * s, power * sin(Math.PI * u) ** 1.5 * 0.85, i % 4 ? 'warm' : 'lilac', i % 3 ? 'dot' : 'star');
  }
  ORBIT.forEach((points, k) => {
    const front = fract(t / 3 - k * 0.22) * 1.5;
    for (let i = 0; i < 16; i++) {
      const u = front - i * 0.016;
      if (u < 0 || u > 1) continue;
      const alpha = power * (i ? 0.8 - i * 0.045 : 1) * Math.min(1, u * 8, (1 - u) * 8);
      put(at(along(points, u)), (i ? 9 - i * 0.45 : 20) * s, alpha, 'warm', i ? 'dot' : 'star');
    }
  });
}

/** Sparkles around a mascot whose square starts at (x, y). Draw them before it. */
export function halo(g: CanvasRenderingContext2D, [x, y]: Point, size: number, t: number, alpha = 1) {
  for (let i = 0; i < 16; i++) {
    const a = ((i + random(i, 11) * 0.7) / 16) * 6.28;
    const r = 0.44 + 0.08 * random(i, 12);
    const u = fract(t / 3 + random(i, 13));
    const b = sin(Math.PI * u);
    const p: Point = [x + size * (0.5 + cos(a) * r), y + size * (0.47 + sin(a) * r * 0.95 - u * 0.05)];
    spark(g, p, size * (0.014 + 0.026 * random(i, 14)) * (0.4 + b), b * b * alpha, i % 3 ? 'gold' : 'lilac');
  }
}

/** A pop of sparkles, from u = 0 to u = 1. */
export function burst(g: CanvasRenderingContext2D, [x, y]: Point, radius: number, u: number, count = 26) {
  if (u <= 0 || u >= 1) return;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * 6.28 + random(i, 21);
    const r = radius * (0.35 + 0.65 * random(i, 22)) * (1 - (1 - u) ** 3);
    const p: Point = [x + cos(a) * r, y + sin(a) * r + radius * 0.25 * u * u];
    spark(g, p, radius * (0.03 + 0.05 * random(i, 23)) * (1 - u), (1 - u) * 1.3, i % 4 ? 'gold' : 'lilac', i % 3 ? 'star' : 'dot');
  }
}
