// node cms/test.mjs: the kit's checks (cms/kit/test-site.mjs), and Suan Zen's own. 1/3, 2/3, 3/3: a third of them.
import assert from 'node:assert/strict';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { WORDS } from './kit/content.mjs';
import { publish, runExtract } from './kit/publish.mjs';
import { checkWords } from './kit/words.mjs';
import { check, copyOf, pub, testSite } from './kit/test-site.mjs';
import { site } from './site.mjs';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
testSite(ROOT, site);
const r = site.read(ROOT), open = r.fields.filter((f) => f.editable !== false);
// somebody may have typed anything in SPINE: what a text may state is checked on the words this repository wrote
const typed = new Set(Object.keys(JSON.parse(readFileSync(path.join(ROOT, WORDS), 'utf8')).texts)), ours = open.filter((f) => !typed.has(f.key));
const using = (say, fn) => check(say, () => { const dir = copyOf(ROOT); try { fn(dir, (f) => readFileSync(path.join(dir, f), 'utf8')); } finally { rmSync(dir, { recursive: true, force: true }); } });
const go = (dir, changes) => { const x = publish(dir, site, pub(changes)); assert.equal(x.status, 'built', JSON.stringify(x)); return x; };

check('no open text states a number, a price, a time, a day, a place or a course, in either language', () => {
  const FACT = /[0-9๐-๙฿]|\b(two|three|four|five|six|seven|nine|ten|twelve|thirteen|fourteen|sixteen|seventeen|(mon|tues|wednes|thurs|fri|satur|sun)day|zen (kids|ichi|ni|san|boss|yon|sweet))\b|เซน (คิดส์|อิจิ|นิ|ซัง|บอส|ยอน|สวีท)|เจ็ด|พฤหัส|ศุกร์|เสาร์|อาทิตย์|nonthaburi|bangkok|นนทบุรี|กรุงเทพ/i;
  const fine = new Set(['adviser.compare.pick']);   // "Compare two" is what the button does
  for (const f of ours) for (const l of f.langs) if (!fine.has(f.key)) assert.doesNotMatch(r.content[f.key][l], FACT, `${f.key} (${l})`);
});
check('inside SPINE\u2019s frame nobody is asked about cookies and nothing is counted', () => {
  // the file itself is run in a page inside a page: apart from finding its own <script> it may touch nothing there
  const code = readFileSync(path.join(ROOT, 'public/consent.js'), 'utf8'), src = 'https://suanzenomakase.com/consent.js';
  const run = (framed) => { const seen = [], no = (n) => new Proxy({}, { get: (_, k) => { seen.push(`${n}.${String(k)}`); throw new Error('touched'); } });
    const me = { src, getAttribute: () => 'suan-zen', dataset: { consent: 'suan-zen' } }, window = {}; window.parent = framed ? {} : window; window.window = window;
    const document = new Proxy({}, { get: (_, k) => (k === 'currentScript' ? me : k === 'documentElement' ? no('html') : no('document')[k]) });
    try { runInNewContext(code, new Proxy({ window, document }, { has: () => true, get: (t, k) => (k in t ? t[k] : typeof k === 'string' && k in globalThis && !/^(navigator|location|localStorage|sessionStorage|fetch|setTimeout)$/.test(k) ? globalThis[k] : k === Symbol.unscopables ? undefined : no(String(k))) })); } catch (e) { if (e.message !== 'touched') throw e; }
    return seen; };
  assert.deepEqual(run(true), []);
  assert.ok(run(false).length, 'outside a frame it does its work');
});
check('privacy, copyright, allergy and address wording is locked, and how booking works', () => {
  for (const k of ['adviser.course.desktopNote', 'dict.footer.tagline', 'dict.meta.title', 'dict.reserve.lead', 'dict.reserve.panelBody', 'dict.ala.pending', 'dict.coursesSection.footnote']) assert.equal(r.fields.find((f) => f.key === k)?.editable, false, k);
  for (const f of r.fields) if (/^(courses|advice)\./.test(f.key)) assert.equal(f.editable, false, f.key);
  for (const f of open) assert.match(f.where, /the Chinese page keeps its own words/, f.key);
  for (const f of r.fields) if (/^privacy\.|footer\.rights|dietaryNote|address/.test(f.key)) assert.equal(f.key === 'dict.visit.addressLabel' || f.editable === false, true, f.key);
});
check('the address SPINE\u2019s answer waits for is the one the website is built for', () => {
  assert.equal(site.url, `https://${readFileSync(path.join(ROOT, 'public/CNAME'), 'utf8').trim()}/`);
});
check('words this restaurant never uses are refused, and nothing on the website uses one', () => {
  const f = open.find((x) => x.maxLen >= 80);
  for (const w of ['Indulge tonight', 'An elevated evening', 'A culinary journey']) assert.match(checkWords(f, 'en', w, site) ?? '', /never uses/, w);
  assert.match(checkWords(f, 'th', 'มาสัมผัสรสชาติ', site) ?? '', /never uses/);
  for (const [k, c] of Object.entries(r.content)) for (const [l, w] of Object.entries(c)) assert.equal(checkWords({ maxLen: 0, tokens: w.match(/\{[^{}]*\}/g) ?? [] }, l, w, site), null, `${k} (${l})`);
});
using('the content files are never rewritten, and win once somebody changes them', (dir, file) => {
  const src = 'src/content/dictionary.ts', was = file(src), key = ours.find((f) => /^dict\./.test(f.key) && !f.tokens && f.langs.length === 2 && was.split(JSON.stringify(r.content[f.key].en)).length === 2)?.key;
  if (!key) return;   // every one of them was changed in SPINE
  go(dir, [{ key, en: 'Some nights are not a course.', th: 'บางคืนไม่ต้องเป็นคอร์ส' }]);
  assert.equal(file(src), was);
  assert.deepEqual(JSON.parse(file(WORDS)).texts[key].en, { was: r.content[key].en, now: 'Some nights are not a course.' });
  writeFileSync(path.join(dir, src), was.replace(JSON.stringify(r.content[key].en), '"A single dish, some nights."'));
  assert.deepEqual(site.read(dir).content[key], { en: 'A single dish, some nights.', th: 'บางคืนไม่ต้องเป็นคอร์ส' });
  // reading again forgets the English words that no longer count, and only those: they never come back
  runExtract(dir, site, ['--write']);
  assert.deepEqual(JSON.parse(file(WORDS)).texts[key], { th: { was: r.content[key].th, now: 'บางคืนไม่ต้องเป็นคอร์ส' } });
  writeFileSync(path.join(dir, src), was);
  assert.deepEqual(site.read(dir).content[key], { en: r.content[key].en, th: 'บางคืนไม่ต้องเป็นคอร์ส' });
  go(dir, [{ key, en: 'One dish at a time.', th: 'บางคืนไม่ต้องเป็นคอร์ส' }]);
  assert.deepEqual(JSON.parse(file(WORDS)).texts[key].en, { was: r.content[key].en, now: 'One dish at a time.' });
});
using('the Chinese page is never touched', (dir) => {
  const zh = (d) => JSON.stringify(Object.values(site.read(d).source).map((s) => JSON.parse(s, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) && 'zh' in v ? { zh: v.zh } : v))));
  const before = zh(dir);
  go(dir, open.map((f, i) => ({ key: f.key, en: `Words ${i} ${(f.tokens ?? []).join(' ')}`.trim(), th: `คำ ${i} ${(f.tokens ?? []).join(' ')}`.trim() })));
  assert.equal(zh(dir), before);
});
