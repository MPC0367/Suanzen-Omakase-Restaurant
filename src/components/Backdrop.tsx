import { asset } from "@/lib/asset";

/**
 * The restaurant behind every page, held still behind the content and washed
 * back far enough to read over. It carries the whole screen: an even wash,
 * no black band through the middle (globals.css).
 *
 * The photograph is the olive tree at the door at blue hour, on every screen
 * (the studio's choice, 2026-09-18). The empty curved counter is kept as well:
 * set WIDE to "counter" and screens wider than a phone held upright show it
 * instead, the browser choosing between the two (<source media>) before
 * anything downloads, so only one is ever fetched.
 *
 * One element, fixed to the screen, drawn once. There is no scroll listener,
 * no parallax and no animation; the page scrolls over it. It is decoration
 * only — hidden from screen readers, never a target for a tap or a selection.
 * The wash, the ground colour and how each picture is framed are in
 * globals.css (.backdrop); the files come from scripts/backdrop.mjs.
 */

/**
 * Which version: the photographs in their own colour, or in greyscale.
 * Both are built and kept (scripts/backdrop.mjs); this one word chooses.
 */
export const TONE: keyof typeof TONES = "colour";
/** What a screen wider than a phone held upright shows. */
export const WIDE: keyof typeof WIDE_PHOTO = "olive";

const TONES = { colour: "", grey: "-grey" } as const;
const WIDE_PHOTO = { olive: false, counter: true } as const;
const file = (photo: string, w: number, ext: string) => asset(`/photos/${photo}${TONES[TONE]}-${w}.${ext}`);
/** The olive tree with its brightest lights held down (backdrop.mjs). Every
    screen shows this one, the counter layout's phones included: the picture
    as supplied needs a wash of 0.85 over its lit door before the faintest
    text holds 4.5:1, which is what used to black out the middle of the
    screen, and under the even 0.70 wash it would read at about 3.5:1.
    scripts/backdrop.mjs still builds the unheld pair; nothing uses it. */
const oliveHeld = (ext: string) => file("backdrop-tall-held", 680, ext);
const LANDSCAPE = "(orientation: landscape)";

/** A phone held upright. Keep in step with the same query in globals.css. */
const TALL = "(max-width: 63.99rem) and (orientation: portrait)";
const counter = (ext: string) => `${file("backdrop", 1280, ext)} 1280w, ${file("backdrop", 2048, ext)} 2048w`;

export default function Backdrop() {
  const split = WIDE_PHOTO[WIDE];
  return (
    <div className={`backdrop ${split ? "backdrop--split" : "backdrop--olive"}`} aria-hidden="true">
      <picture>
        {/* The olive tree comes at its own size, 680 × 712, and no larger. */}
        {!split && <source type="image/avif" srcSet={oliveHeld("avif")} />}
        {!split && <source type="image/webp" srcSet={oliveHeld("webp")} />}
        {split && <source media={TALL} type="image/avif" srcSet={oliveHeld("avif")} />}
        {split && <source media={TALL} type="image/webp" srcSet={oliveHeld("webp")} />}
        {split && <source media={TALL} srcSet={oliveHeld("jpg")} />}
        {split && <source type="image/avif" srcSet={counter("avif")} sizes="100vw" />}
        {split && <source type="image/webp" srcSet={counter("webp")} sizes="100vw" />}
        <img
          className="backdrop__img"
          src={split ? file("backdrop", 2048, "jpg") : oliveHeld("jpg")}
          srcSet={split ? counter("jpg") : undefined}
          sizes={split ? "100vw" : undefined}
          alt=""
          width={split ? 2048 : 680}
          height={split ? 1165 : 712}
          decoding="async"
          fetchPriority="low"
          draggable={false}
        />
      </picture>
    </div>
  );
}
