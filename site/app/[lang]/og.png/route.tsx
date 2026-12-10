import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getDict } from '@/lib/dict';
import { asLocale, locales } from '@/lib/i18n';

// The sharing image (og:image) of every page, /<lang>/og.png, drawn at build time in the MagicMood colours: Next renders
// this JSX to PNG with its bundled renderer, no external service. The lockup is the SVG of the kit (public/brand); the sky
// and the 3D mascot are the AVIF of the kit v2 (site/design/magicmood/v2) converted once to JPEG and PNG in art/, since
// the renderer does not read AVIF; the title font is the Poppins of the site (woff). One image per language.
export const dynamic = 'force-static';
const size = { width: 1200, height: 630 };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const root = process.cwd();
const svg = (name: string) => `data:image/svg+xml;base64,${readFileSync(join(root, 'public/brand', name)).toString('base64')}`;
const art = (name: string, type: string) =>
  `data:${type};base64,${readFileSync(join(root, 'app/[lang]/og.png/art', name)).toString('base64')}`;

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const lang = asLocale((await params).lang);
  const t = getDict(lang).home;
  // The eyebrow without the name, which the lockup already shows: « Le serveur MCP de Moodle ».
  const rest = t.eyebrow.replace(/^MagicMood · /, '');
  const tagline = rest.charAt(0).toUpperCase() + rest.slice(1);
  const poppins = readFileSync(join(root, 'app/fonts/poppins/poppins-latin-700-normal.woff'));
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: '#210846',
          color: '#ffffff',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={art('og-sky.jpg', 'image/jpeg')} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0 }} />
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1200,
            height: 630,
            background: 'linear-gradient(90deg, rgba(33,8,70,0.88) 0%, rgba(33,8,70,0.7) 45%, rgba(33,8,70,0) 68%)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={art('og-mascot.png', 'image/png')} width={340} height={425} style={{ position: 'absolute', right: 70, bottom: 110 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', width: 760, height: '100%' }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={svg('lockup-light.svg')} width={360} height={54} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', fontSize: 28, color: '#ffc043', fontFamily: 'Poppins' }}>{tagline}</div>
            <div style={{ display: 'flex', fontSize: 60, lineHeight: 1.12, letterSpacing: '-0.02em', fontFamily: 'Poppins' }}>{t.title}</div>
          </div>
          <div style={{ display: 'flex', gap: 36, fontSize: 24, color: '#e8ddfb' }}>
            {t.facts.map((f) => (
              <div key={f.label} style={{ display: 'flex', alignItems: 'baseline', gap: 10, whiteSpace: 'nowrap' }}>
                <span style={{ color: '#ffc043', fontFamily: 'Poppins' }}>{f.value}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Poppins', data: poppins, weight: 700, style: 'normal' }],
      headers: { 'Content-Type': 'image/png' },
    },
  );
}
