// Reads this website's content files as the site itself loads them, and prints every text it finds. Run by kit/content.mjs in a
// process of its own, so each reading is fresh. Needs Node 24 (it reads TypeScript by itself) and nothing installed.
//   node cms/kit/read-content.mjs <website folder> <module:export:name,...> [--as-written]     --as-written: without SPINE's words
import { registerHooks } from 'node:module';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(process.argv[2]), wanted = process.argv[3].split(',').map((x) => x.split(':')), plain = process.argv[4] === '--as-written';
const file = (p) => [p, `${p}.ts`, `${p}.tsx`, path.join(p, 'index.ts')].find((x) => existsSync(x) && statSync(x).isFile());
registerHooks({
  resolve(spec, ctx, next) {
    const base = spec.startsWith('@/') ? path.join(root, 'src', spec.slice(2)) : /^\.\.?\//.test(spec) && ctx.parentURL?.startsWith('file:') ? path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec) : null;
    const at = base && file(base);
    return at ? { url: pathToFileURL(at).href, shortCircuit: true } : next(spec, ctx);
  },
  load(url, ctx, next) {
    if (!url.endsWith('.json')) return next(url, ctx);
    const text = plain && url.endsWith('/website-texts.json') ? '{"texts":{}}' : readFileSync(fileURLToPath(url), 'utf8');
    return { format: 'module', source: `export default ${text}`, shortCircuit: true };
  },
});

const isL = (x) => x && typeof x === 'object' && !Array.isArray(x) && 'en' in x;
/** Every text of a tree: { key, en, th, zh }. The keys are the ones src/content/website-texts.ts walks. */
function texts(name, tree) {
  const out = new Map();
  const put = (key, lang, words) => { if (!out.has(key)) out.set(key, { key }); out.get(key)[lang] = words; };
  (function go(node, segs, lang) {
    if (typeof node === 'string') { if (lang) put([name, ...segs].join('.'), lang, node); return; }
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) { node.forEach((x, i) => go(x, [...segs, typeof x?.id === 'string' ? x.id : String(i)], lang)); return; }
    if (!lang && isL(node)) { for (const l of ['en', 'th', 'zh']) if (l in node) go(node[l], segs, l); return; }
    for (const [k, v] of Object.entries(node)) go(v, [...segs, k.replace(/[^\w-]/g, '-')], lang);
  })(tree, [], null);
  return [...out.values()];
}
const out = {};
for (const [mod, exp, name] of wanted) {
  const m = await import(pathToFileURL(path.join(root, mod)).href);
  out[name] = { file: mod, texts: texts(name, m[exp]), tree: m[exp] };
}
process.stdout.write(JSON.stringify(out));
