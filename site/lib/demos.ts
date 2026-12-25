import manifest from '@/public/demos/demos.json';
import type { Locale } from './i18n';
import { typography } from './typography';

/** An entry of public/demos/demos.json, written by scripts/sync-demos.mjs from the demo tooling. */
export type Demo = {
  id: string;
  title: Record<Locale, string>;
  plugin: string;
  model: string;
  duration_s: number;
  measures: { tokens_processed: number };
  files: { mp4: string; webm: string; poster: string; captions: Record<Locale, string> };
};

/** The demos of the site, in the order of the manifest. */
export const demos: Demo[] = (manifest.demos as Demo[]).map((d) => ({ ...d, title: { ...d.title, fr: typography(d.title.fr) } }));

export function demoById(id: string): Demo {
  const demo = demos.find((d) => d.id === id);
  if (!demo) throw new Error(`No demo "${id}" in public/demos/demos.json (node scripts/sync-demos.mjs <folder>).`);
  return demo;
}

/** Public address of a file of a demo. */
export function demoFile(name: string): string {
  return `/demos/${name}`;
}
