/**
 * Words changed in SPINE (Website > Texts), laid over the words in these content files.
 *
 * The content files stay the source and are never rewritten. A change made in SPINE is one entry in
 * website-texts.json: what this file said when the words were typed ("was") and the new words ("now").
 * Change the same text here later and the newer words here win; the old entry stops counting.
 * Nothing here reaches a visitor but the words themselves. How it is read, checked and published: cms/README.md.
 */
import changed from "./website-texts.json";

type Change = { was: string; now: string };
type Node = Record<string, unknown>;
const CHANGES = changed.texts as unknown as Record<string, Partial<Record<"en" | "th", Change>>>;

/** One step down: a list goes by its items' own ids where they have one, otherwise by place. SPINE's keys have no colon: "room:x" is "room-x". */
const step = (node: unknown, seg: string): unknown => {
  if (Array.isArray(node)) return node.find((x) => (x as Node | null)?.id === seg) ?? node[Number(seg)];
  const at = Object.keys((node ?? {}) as Node).find((k) => k.replace(/[^\w-]/g, "-") === seg);
  return at === undefined ? undefined : (node as Node)[at];
};
/** Where a node splits by language, take that language. */
const inLang = (node: unknown, lang: string): unknown =>
  node && typeof node === "object" && !Array.isArray(node) && "en" in node && "th" in node && typeof (node as Node)[lang] === "object" ? (node as Node)[lang] : node;

/** The content itself, with SPINE's words in it. `name` starts each of its keys: "dict.visit.heading". */
export function withSpine<T>(name: string, tree: T): T {
  for (const [key, langs] of Object.entries(CHANGES)) {
    if (!key.startsWith(`${name}.`)) continue;
    const path = key.slice(name.length + 1).split(".");
    for (const lang of ["en", "th"] as const) {
      const change = langs[lang];
      if (!change) continue;
      let node = inLang(tree, lang);
      for (const seg of path.slice(0, -1)) node = inLang(step(node, seg), lang);
      const last = step(node, path[path.length - 1]);
      const [holder, at] = typeof last === "string" ? [node, path[path.length - 1]] : [last, lang];
      if (holder && typeof holder === "object" && (holder as Node)[at] === change.was) (holder as Node)[at] = change.now;
    }
  }
  return tree;
}
