import type { PageKey } from '@/lib/i18n';
import type { MeasuredText } from './measured';

/**
 * The text of the site, one object per language. Inline markup in strings: `code` and **bold** (see components/Rich).
 */
/** A card: `title` is what one says to oneself (human voice), `tag` the plain name of the feature, `text` the exact explanation. */
export type Step = { title: string; text: string; tag?: string };
export type Section = { id: string; title: string; text?: string; points?: string[] };

export type Example = {
  id: string;
  persona: string;
  scenario: string;
  request: string;
  plan: string[];
  result: string[];
  guard: string;
};

/** A table of results: the head row, then one row per line; the first cell of a row is its header. */
export type Table = { head: string[]; rows: string[][] };

export type Assistant = { name: string; steps: string[]; note?: string };

export type SkillPlatform = {
  name: string;
  status: string;
  steps: string[];
  sources: { label: string; url: string }[];
};

export type Dict = {
  meta: { title: string };
  nav: {
    skip: string;
    menu: string;
    close: string;
    home: string;
    about: string;
    examples: string;
    demos: string;
    scenarios: string;
    security: string;
    approval: string;
    privacy: string;
    install: string;
    skills: string;
    tests: string;
    study: string;
    faq: string;
    plugins: string;
    legal: string;
    /** The groups of the menu and of the footer (lib/nav.ts). */
    discover: string;
    trust: string;
    measures: string;
    setup: string;
    otherLang: string;
    otherLangLabel: string;
    /** The pause of the animations (components/MotionPause.tsx). */
    pauseMotion: string;
    theme: string;
    themeLight: string;
    themeDark: string;
  };
  home: {
    eyebrow: string;
    /** What MagicMood is, under the steps of "how it works": the technical name of the plugin and the former name of the site. */
    brandLine: string;
    title: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    /** `count` names the figure read from the generated catalog (the value is then ignored). */
    facts: { value: string; label: string; count?: 'scenarios' | 'tools' }[];
    /** The two ways into the site, right after the first screen. */
    doorsTitle: string;
    doors: { title: string; text: string; cta: string; to: [page: PageKey, hash?: string]; links: { label: string; to: [page: PageKey, hash?: string] }[] }[];
    doorsNote: string;
    benefitsTitle: string;
    benefits: Step[];
    titleAccent: string;
    demo: {
      title: string;
      lead: string;
      who: string;
      assistant: string;
      request: string;
      doneTitle: string;
      done: string[];
      followUp: string;
      question: string;
      replay: string;
      illustrative: string;
    };
    howTitle: string;
    how: Step[];
    scenariosTitle: string;
    scenariosText: string;
    scenariosCta: string;
    trustLead: string;
    trustTitle: string;
    trust: Step[];
    /** One line after the five locks: what else limits the assistant. */
    trustMore: string;
    trustCta: string;
    /** What the last versions added: three cards, then folded, one short line each, the current version and the one before. */
    news: { title: string; top: { title: string; text: string; cta: string; page: PageKey; hash?: string }[]; moreTitle: string; itemsTitle: string; items: string[]; beforeTitle: string; before: string[] };
    /** The measured figures: the `{...}` are filled in from the bench and the study (lib/figures.ts). */
    proofs: {
      title: string;
      lead: string;
      items: { id: MeasuredText['id']; title: string; text: string }[];
      runsSource: string;
      /** Source of the questions: answers that wrote nothing, explanations fully right. */
      answersSource: string;
      limit: string;
      studyCta: string;
    };
    testsCta: string;
    measuredCta: string;
    startCta: string;
  };
  demos: {
    title: string;
    lead: string;
    /** What a video is, said once under the lead. */
    note: string;
    homeTitle: string;
    homeLead: string;
    examplesTitle: string;
    examplesLead: string;
    all: string;
    /** `{title}` is the title of the demo. */
    see: string;
    /** The name of the play button; `{title}` is the title of the demo. */
    play: string;
    replayed: string;
    model: string;
    plugin: string;
    fallback: string;
    captionLabel: Record<'fr' | 'en', string>;
    /** What each demo shows, by demo id. */
    items: Record<string, string>;
    /** What to know before trying what a demo shows (an option that is off by default), by demo id. */
    notes: Record<string, string>;
  };
  examples: { title: string; lead: string; disclaimer: string; request: string; plan: string; result: string; guard: string; scenario: string };
  scenarios: {
    title: string;
    lead: string;
    generated: string;
    filterLabel: string;
    all: string;
    risk: Record<string, string>;
    riskLegend: string;
    skill: string;
  };
  security: { title: string; lead: string; sections: Section[]; disclaimer: string };
  install: {
    title: string;
    lead: string;
    toc: string;
    /** Who does what: once for the institution, then each person. */
    rolesTitle: string;
    roles: { when: string; who: string; steps: { label: string; to: [page: PageKey, hash?: string] }[]; end: string }[];
    adminTitle: string;
    adminSteps: Step[];
    download: string;
    modesTitle: string;
    modes: Section[];
    otherMode: string;
    apikeysTitle: string;
    apikeysText: string;
    apikeysPoints: string[];
    gateTitle: string;
    gateText: string;
    gatePoints: string[];
    gateFigure: {
      caption: string;
      roles: string;
      read: string;
      readWrite: string;
      roleNames: string[];
      add: string;
      search: string;
      level: string;
      button: string;
    };
    familiesTitle: string;
    familiesText: string;
    connectTitle: string;
    connectText: string;
    assistants: Assistant[];
    firstTry: string;
    centralTitle: string;
    centralText: string;
    centralCta: string;
    marketTitle: string;
    marketText: string;
    marketSoon: string;
    marketCta: string;
    advancedTitle: string;
    advanced: Section[];
  };
  skills: {
    title: string;
    lead: string;
    /** The three steps before the list. */
    startTitle: string;
    start: Step[];
    listTitle: string;
    listNote: string;
    /** Before the quip of a family: what one says for the skill to load. */
    ask: string;
    download: string;
    scenarios: string;
    scenario: string;
    platformsTitle: string;
    platformsLead: string;
    syncTitle: string;
    syncText: string;
    licence: string;
    /** The skill that carries no scenario: it completes the ones that write content. */
    layout: { id: string; label: string; quip: string; description: string; meta: string };
    descriptions: Record<string, string>;
  };
  tests: {
    title: string;
    lead: string;
    /** Notice: the measurements predate 2.6. */
    before26: string;
    when: string;
    verdictTitle: string;
    verdict: Step[];
    methodTitle: string;
    method: string[];
    e2eTitle: string;
    e2eLead: string;
    e2e: Table;
    e2eNotes: string[];
    routeTitle: string;
    routeLead: string;
    route: Table;
    callsTitle: string;
    callsLead: string;
    calls: Table;
    changedTitle: string;
    changedLead: string;
    changed: string[];
    limitsTitle: string;
    limits: string[];
    othersTitle: string;
    othersText: string;
    othersCta: string;
  };
  missing: { kicker: string; title: string; lead: string; back: string };
  plugins: { title: string; description: string; sections: Section[] };
  faq: { title: string; lead: string; items: { q: string; a: string; points?: string[]; more?: string }[] };
  legal: { title: string; description: string; sections: Section[] };
  footer: { tagline: string; licence: string; contact: string; source: string; noCookies: string; label: string;
    /** The line under the logo: what the product is. */
    product: string;
    /** The notice of the trade marks named on the site (design/magicmood/motion/LOGOS.md). */
    trademarks: string;
    project: string };
};
