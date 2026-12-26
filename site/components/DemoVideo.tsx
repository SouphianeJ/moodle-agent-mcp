import Link from 'next/link';
import type { Dict } from '@/content/types';
import { duration, tokens } from '@/content/measured';
import { demoById, demoFile } from '@/lib/demos';
import { href, locales, type Locale } from '@/lib/i18n';
import { Arrow } from './Icons';
import { VideoCover } from './VideoCover';

type Labels = Dict['demos'];

/**
 * A demo video: WebM then MP4, poster, captions in both languages (the one of the page is the default track). Nothing is
 * loaded before the visitor presses play (preload="none", the poster stands in), nothing plays by itself, and the 16/9 frame
 * is reserved by the CSS so that the page does not move. The caption reads its figures from the manifest.
 */
export function DemoVideo({ id, lang, t, heading = 'h3' }: { id: string; lang: Locale; t: Labels; heading?: 'h2' | 'h3' }) {
  const demo = demoById(id);
  const Heading = heading;
  const title = demo.title[lang];
  // The track of the page language first.
  const tracks = [...locales].sort((a, b) => Number(b === lang) - Number(a === lang));
  return (
    <figure className="demo" id={id} aria-labelledby={`demo-${id}`}>
      <Heading id={`demo-${id}`} className="demo-title">
        {title}
      </Heading>
      <VideoCover label={`${t.play.replace('{title}', title)} (${duration(demo.duration_s)})`} time={duration(demo.duration_s)}>
        <video controls playsInline preload="none" poster={demoFile(demo.files.poster)} aria-labelledby={`demo-${id}`}>
          <source src={demoFile(demo.files.webm)} type="video/webm" />
          <source src={demoFile(demo.files.mp4)} type="video/mp4" />
          {tracks.map((l) => (
            <track key={l} kind="captions" src={demoFile(demo.files.captions[l])} srcLang={l} label={t.captionLabel[l]} default={l === lang} />
          ))}
          <a href={demoFile(demo.files.mp4)}>{t.fallback}</a>
        </video>
      </VideoCover>
      <figcaption className="demo-caption">
        <span>
          {duration(demo.duration_s)} · {t.replayed}
        </span>
        <span>
          {t.model} <code>{demo.model}</code> · {t.plugin} {demo.plugin} · {tokens(demo.measures.tokens_processed, lang)}
        </span>
      </figcaption>
    </figure>
  );
}

/** A plain link to the video of a demo on the /demos page (no player, no weight). */
export function DemoLink({ id, lang, t }: { id: string; lang: Locale; t: Labels }) {
  const demo = demoById(id);
  return (
    <Link className="demo-link" href={href(lang, 'demos', id)}>
      {t.see.replace('{title}', demo.title[lang])} <Arrow />
    </Link>
  );
}

/** A demo as a thumbnail: the image of its session, its title and its duration, linked to its player on the /demos page. */
export function DemoThumb({ id, lang }: { id: string; lang: Locale }) {
  const demo = demoById(id);
  return (
    <Link className="demo-thumb" href={href(lang, 'demos', id)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={demoFile(demo.files.poster)} alt="" width={1280} height={720} loading="lazy" />
      <span>
        <strong>{demo.title[lang]}</strong>
        <small>{duration(demo.duration_s)}</small>
      </span>
    </Link>
  );
}
