// Renders the motion of MagicMood to files, from the sources of this folder and of ../v6.
//
//   node render.mjs teaser          teaser/magicmood-teaser-fr-16x9.mp4 and -9x16.mp4, the same in English in out/, and the
//                                   light copies of the home page (720 px, MP4 and WebM, with their posters) in ../../../public/teaser/
//   node render.mjs still           plug/plug-names-1672x941.webp, the picture of the cables with the names of the assistants
//   node render.mjs gif             out/teaser.gif (600 px wide: heavy, for the places that refuse a video)
//   node render.mjs loops           out/home.mp4 and out/<pose>.webp, loops of 6 seconds (the poses on a transparent ground)
//   node render.mjs sheet [9] [en]  out/sheet.jpg: one picture every 1.2 s, to check the whole teaser at a glance
//   node render.mjs preview         serves the teaser at http://localhost:8130/ (add ?tall for the portrait one, ?en for English)
//
// Needs ffmpeg, the packages of site/ (npm ci) and Playwright with its Chromium, which this repository does not install:
// npm install --no-save playwright && npx playwright install chromium, or NODE_PATH="$(npm root -g)" when it is global.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { availableParallelism, tmpdir } from 'node:os';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '../../..');
const require = createRequire(import.meta.url);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

/** Serves this folder at /, the kit at /kit/, the site at /app/, /data/, /public/, the engine of the site as /engine.js and the words of the teaser as /text.js. */
function serve(port) {
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    try {
      let type = types[extname(path)];
      let body;
      const sources = { '/engine.js': 'lib/motion/engine.ts', '/text.js': 'content/teaser.ts' };
      if (sources[path]) {
        const ts = require(join(site, 'node_modules/typescript'));
        const source = readFileSync(join(site, sources[path]), 'utf8');
        body = ts.transpileModule(source, { compilerOptions: { target: 'ES2022', module: 'ESNext' } }).outputText;
      } else {
        const root = path.startsWith('/kit/') ? dirname(here) : /^\/(app|data|public)\//.test(path) ? site : here;
        const file = resolve(root, `.${path === '/' ? '/render.html' : path.replace(/^\/kit/, '')}`);
        if (!file.startsWith(root + sep)) throw new Error('outside');
        type ??= 'text/html';
        body = readFileSync(file);
      }
      response.writeHead(200, { 'Content-Type': type }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((done) => server.listen(port, '127.0.0.1', () => done(server)));
}

const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const command = process.argv[2];

if (command === 'preview') {
  await serve(8130);
  console.log('http://localhost:8130/');
} else if (!['teaser', 'still', 'gif', 'loops', 'sheet'].includes(command)) {
  console.error('usage: node render.mjs teaser | still | gif | loops | sheet [width height] | preview');
  process.exit(1);
} else {
  const { chromium } = require('playwright');
  const server = await serve(0);
  const url = `http://127.0.0.1:${server.address().port}/?render`;
  const temp = mkdtempSync(join(tmpdir(), 'magicmood-'));
  // One browser per core: each draws its share of the frames.
  const browsers = await Promise.all(
    Array.from({ length: command === 'still' ? 1 : Math.min(availableParallelism(), 4) }, () =>
      chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }),
    ),
  );
  try {
    const pages = await Promise.all(
      browsers.map(async (browser) => {
        const page = await browser.newPage();
        page.on('pageerror', (error) => console.error(error.message));
        await page.goto(url);
        await page.waitForFunction(() => window.ready, undefined, { timeout: 30_000 });
        return page;
      }),
    );
    const duration = await pages[0].evaluate(() => window.duration);

    /** Draws the frames of a job, returns the pattern that ffmpeg reads. */
    const frames = async (job, w, h, fps, seconds, lang = 'fr') => {
      const folder = join(temp, `${job}-${w}x${h}-${lang}`);
      mkdirSync(folder);
      const count = Math.round(fps * seconds);
      const ext = job === 'teaser' || job === 'home' ? 'jpg' : 'png';
      await Promise.all(
        pages.map(async (page, n) => {
          for (let i = n; i < count; i += pages.length) {
            const data = await page.evaluate((a) => window.frame(...a), [job, w, h, i / fps, lang]);
            writeFileSync(join(folder, `${String(i).padStart(4, '0')}.${ext}`), Buffer.from(data.split(',')[1], 'base64'));
          }
        }),
      );
      return join(folder, `%04d.${ext}`);
    };
    const mp4 = (pattern, fps, file) =>
      ffmpeg('-framerate', String(fps), '-i', pattern, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '26', '-movflags', '+faststart', '-map_metadata', '-1', file);
    const out = join(here, 'out');
    mkdirSync(out, { recursive: true });

    if (command === 'teaser') {
      mkdirSync(join(here, 'teaser'), { recursive: true });
      // The home page plays a light copy: 720 px, no sound, a poster taken at the end of the opening.
      const web = join(site, 'public/teaser');
      mkdirSync(web, { recursive: true });
      for (const lang of ['fr', 'en']) {
        for (const [w, h, name] of [[1920, 1080, '16x9'], [1080, 1920, '9x16']]) {
          const master = join(lang === 'fr' ? join(here, 'teaser') : out, `magicmood-teaser-${lang}-${name}.mp4`);
          mp4(await frames('teaser', w, h, 30, duration, lang), 30, master);
          const scale = w > h ? '1280:720' : '720:1280';
          ffmpeg('-i', master, '-vf', `scale=${scale}:flags=lanczos`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '28', '-an', '-movflags', '+faststart', '-map_metadata', '-1', join(web, `teaser-${lang}-${name}.mp4`));
          ffmpeg('-i', master, '-vf', `scale=${scale}:flags=lanczos`, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '40', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-an', '-map_metadata', '-1', join(web, `teaser-${lang}-${name}.webm`));
          ffmpeg('-ss', '2.9', '-i', master, '-frames:v', '1', '-vf', `scale=${scale}:flags=lanczos`, '-c:v', 'libwebp', '-q:v', '80', join(web, `teaser-${lang}-${name}.poster.webp`));
        }
      }
    } else if (command === 'still') {
      ffmpeg('-i', await frames('still', 1672, 941, 1, 1), '-frames:v', '1', '-c:v', 'libwebp', '-q:v', '92', join(here, 'plug/plug-names-1672x941.webp'));
    } else if (command === 'gif') {
      const filter = 'split[a][b];[a]palettegen=max_colors=160:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle';
      ffmpeg('-framerate', '12', '-i', await frames('teaser', 600, 338, 12, duration), '-vf', filter, join(out, 'teaser.gif'));
    } else if (command === 'loops') {
      mp4(await frames('home', 1280, 720, 25, 6), 25, join(out, 'home.mp4'));
      for (const name of ['hello', 'thinking', 'magnifier', 'security']) {
        ffmpeg('-framerate', '16', '-i', await frames(name, 360, 360, 16, 6), '-c:v', 'libwebp_anim', '-q:v', '72', '-loop', '0', join(out, `${name}.webp`));
      }
    } else {
      const [w, h] = process.argv.includes('9') ? [270, 480] : [480, 270];
      const lang = process.argv.includes('en') ? 'en' : 'fr';
      ffmpeg('-framerate', '1', '-i', await frames('teaser', w, h, 1 / 1.2, duration, lang), '-vf', 'tile=6x6', '-frames:v', '1', join(out, 'sheet.jpg'));
    }
  } finally {
    await Promise.all(browsers.map((browser) => browser.close()));
    server.close();
    rmSync(temp, { recursive: true, force: true });
  }
}
