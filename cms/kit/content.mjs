// For a website whose words live in TypeScript content files (Next.js) and whose pages GitHub Actions builds.
//
// The content files are never rewritten. New words are kept in src/content/website-texts.json with what the file said when
// they were typed, and src/content/website-texts.ts lays them over the content as it loads. A publication is proved on the
// content exactly as the website loads it: every asked text reads as sent, and nothing else in any content file moved.
// The pages are made from that content alone.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { limitOf } from './words.mjs';

export const WORDS = 'src/content/website-texts.json';
const READER = fileURLToPath(new URL('./read-content.mjs', import.meta.url));
/** The content as the website loads it now, or (asWritten) as its files say without SPINE's words. A fresh process each time. */
const load = (root, modules, asWritten = false) => JSON.parse(execFileSync(process.execPath, ['--no-warnings', READER, root, modules.map((m) => m.join(':')).join(','), ...(asWritten ? ['--as-written'] : [])], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] }));

/** url: the website's address, with a slash at the end.
 *  modules: [[file, export, name]] in the order SPINE lists them.
 *  list(texts): the texts SPINE lists, in order: [{ key, tab, section, label, where, paths, link?, scope?, type?, kind?, lock?, short?, alike? }];
 *  texts is a Map key -> { en, th, zh } of everything the content says. A text it leaves out is simply not in SPINE.
 *  short: how many letters fit (a menu word, a button). alike: written once, in English, and shown so on the Thai page too. */
/** SPINE's words: { key: { en: { was, now }, th: { was, now } } }, "was" being what the file said when they were typed. */
const typedIn = (root) => JSON.parse(readFileSync(path.join(root, WORDS), 'utf8')).texts;
const keep = (root, texts) => writeFileSync(path.join(root, WORDS), JSON.stringify({ texts: Object.fromEntries(Object.entries(texts).sort(([a], [b]) => (a < b ? -1 : 1))) }, null, 1) + '\n');
/** After the files were changed by hand, language by language. In a list a text is known by its place ("dining.body.0"), so a
 *  line put in front moves every text after it: SPINE's words follow their sentence when it now stands at exactly one other place
 *  of the same list. Words whose sentence the file no longer has are taken out: left there, they would come back the day somebody
 *  puts the old sentence back. said: a Map key -> the text as the files say it. Changes `texts`, and says what moved and what went. */
function settle(texts, said) {
  const list = (key) => key.replace(/\.\d+(?=\.|$)/g, '.#'), next = {}, away = [], moved = [], gone = [];
  const put = (key, l, c) => { (next[key] ??= {})[l] = c; };
  for (const [key, langs] of Object.entries(texts)) for (const [l, c] of Object.entries(langs)) if (said.get(key)?.[l] === c.was) put(key, l, c); else away.push([key, l, c]);
  for (const [key, l, c] of away) {
    const to = list(key) === key ? [] : [...said.keys()].filter((k) => list(k) === list(key) && said.get(k)[l] === c.was);
    if (to.length === 1 && !next[to[0]]?.[l]) { put(to[0], l, c); moved.push(`${key} is ${to[0]} (${l})`); } else gone.push(`${key} (${l}): “${c.now}”`);
  }
  for (const k of Object.keys(texts)) delete texts[k];
  for (const [k, langs] of Object.entries(next)) texts[k] = Object.fromEntries(Object.entries(langs).sort(([a], [b]) => (a < b ? -1 : 1)));
  return { moved, gone };
}
const longest = (w) => Math.max(0, ...Object.values(w).map((x) => [...(x ?? '')].length));

export function contentSite({ name, url, schema, forbid = [], modules, pages, list }) {
  const files = [...new Set(modules.map((m) => m[0]))];
  const asWritten = (root) => new Map(Object.values(load(root, modules, true)).flatMap((m) => m.texts).map((t) => [t.key, t]));
  return {
    name, url, schema, forbid,
    files: () => files,
    build(root) { load(root, modules); },
    read(root) {
      const all = load(root, modules), texts = new Map(Object.values(all).flatMap((m) => m.texts).map((t) => [t.key, t])), typed = typedIn(root);
      const fields = [], content = {};
      for (const { key, lock, langs: only, short, alike, ...where } of list(texts)) {
        const t = texts.get(key);
        if (!t?.en) continue;
        if (alike && lock && !t.th) t.th = t.en;
        const langs = (only ?? ['en', 'th']).filter((l) => t[l]), tokens = [...new Set(t.en.match(/\{[^{}]*\}/g) ?? [])];
        content[key] = Object.fromEntries(langs.map((l) => [l, t[l]]));
        // room to grow is counted from the file's own words, so it is the same after every publication
        const own = Object.fromEntries(langs.map((l) => { const c = typed[key]?.[l]; return [l, c && c.now === t[l] ? c.was : t[l]]; }));
        const maxLen = Math.max(short || limitOf(...Object.values(own)), longest(own), longest(content[key]));
        fields.push({ key, kind: 'text', type: 'line', ...where, langs, maxLen, required: true, ...(tokens.length ? { tokens } : {}), ...(lock ? { editable: false, protectReason: lock } : {}) });
      }
      const source = Object.fromEntries(files.map((f) => [f, JSON.stringify(Object.fromEntries(Object.entries(all).filter(([, m]) => m.file === f).map(([n, m]) => [n, m.tree])))]));
      return { pages, files, source, fields, content, facts: {} };
    },
    write(root, words) {
      const said = asWritten(root), texts = typedIn(root);
      settle(texts, said);
      for (const [key, w] of words) {
        const kept = Object.entries(w).filter(([l, now]) => said.get(key)[l] !== now).map(([l, now]) => [l, { was: said.get(key)[l], now }]);
        if (kept.length) texts[key] = Object.fromEntries(kept); else delete texts[key];
      }
      keep(root, texts);
      this.build(root);
    },
    /** After somebody changed the files by hand: SPINE's words follow their sentences, and those that no longer count go. */
    tidy(root) {
      const texts = typedIn(root), { moved, gone } = Object.keys(texts).length ? settle(texts, asWritten(root)) : { moved: [], gone: [] };
      if (moved.length || gone.length) keep(root, texts);
      return { moved, gone };
    },
    /** A content file with its listed words taken out. */
    shape(root, file, source) {
      const trees = JSON.parse(source), mine = new Set(this.keys ??= list(null).map((x) => x.key));
      const blank = (node, segs, lang) => {
        if (typeof node === 'string') return lang && mine.has(segs.join('.')) ? '' : node;
        if (Array.isArray(node)) return node.map((x, i) => blank(x, [...segs, typeof x?.id === 'string' ? x.id : String(i)], lang));
        if (!node || typeof node !== 'object') return node;
        const split = !lang && 'en' in node;
        return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, split && /^(en|th|zh)$/.test(k) ? blank(v, segs, k) : blank(v, [...segs, k.replace(/[^\w-]/g, '-')], lang)]));
      };
      return JSON.stringify(Object.fromEntries(Object.entries(trees).map(([n, t]) => [n, blank(t, [n], null)])));
    },
    pictureProblem: () => 'photographs of this website are not changed in SPINE',
    /** for the kit's own test: a content file that changed by more than the words asked (its last line of words) */
    meddle(root) { const f = path.join(root, files[0]), s = readFileSync(f, 'utf8'), m = [...s.matchAll(/^ +(?!en|th|zh)[a-zA-Z]+: "(?=[^"\n]+",$)/gm)].at(-1); if (!m) throw new Error('nothing to meddle with'); const i = m.index + m[0].length; writeFileSync(f, `${s.slice(0, i)}more ${s.slice(i)}`); },
  };
}

/** What SPINE reads and shows is served with the website: called at the end of the website's own export. */
export function serveForSpine(root, out) {
  mkdirSync(path.join(out, 'cms'), { recursive: true });
  cpSync(path.join(root, 'cms/registry.json'), path.join(out, 'cms/registry.json'));
  cpSync(path.join(root, 'content'), path.join(out, 'content'), { recursive: true });
  writeFileSync(path.join(out, 'cms/preview.js'), readFileSync(path.join(root, 'cms/spine-preview.js'), 'utf8') + readFileSync(path.join(root, 'cms/kit/preview-words.js'), 'utf8'));
}
