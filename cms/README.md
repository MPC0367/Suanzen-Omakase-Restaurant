# The website's texts in SPINE

SPINE (O2's back office) has a **Website** page where the texts of this website are changed. Nobody edits code for that.
This folder is the website's side of it.

## What happens when somebody presses Publish

1. SPINE puts the changes on the `cms-inbox` branch of this repository.
2. The workflow there runs `cms/build.mjs` on `main`. It refuses a change if the words on the website moved since it was
   typed, if a language is missing, if a mark such as `{course}` was dropped, or if it has a word this website never uses.
3. The new words go into `src/content/website-texts.json`. The content is then loaded as the website loads it, and
   compared: every asked text reads as sent and nothing else moved, or everything goes back and SPINE is told.
4. The new revision is committed to `main` and `pages.yml` builds and publishes the website, as after any push. If that
   build fails, the website stays as it was, and the build is tried once more.
5. SPINE is answered last, when the website itself shows the words: usually after two or three minutes. If GitHub fails, the
   website's build fails or a run is stopped, the run is red, nothing is answered and the publication stays in the queue. When
   the cause is gone, press Re-run on "Publish texts from SPINE" and it carries on from there; so does the next publication. A
   publication that already arrived is not made twice.

Every revision is kept in `content/r<N>.json`.

## For whoever edits this website by hand

Carry on as before, in `src/content/*.ts`. The "Website texts" workflow reads the content again after a push, so SPINE
never shows old words. To do it yourself: `node cms/extract.mjs --write`, then `node cms/test.mjs`.

- **The content files win.** `website-texts.json` keeps what the file said when the words were typed in SPINE. Change that
  text in the file and the file's words are used. If a text on the website is not what the file says, look there.
- A text is listed in SPINE when `cms/site.mjs` names it, with its place on the page and, if it is locked, the reason.
- SPINE changes English and Thai. A text that states a fact is locked while the Chinese page states it too.
- **A list is known by its places** (`body.0`, `body.1`). Put a line in front, and SPINE's words follow their sentence as soon as
  the list is read again; until then (a minute or two) the website shows the file's own sentence, so better run `extract.mjs`
  before you push. Then name the new line in `cms/site.mjs`, and look at the locks after it: they go by place too.
- Words from SPINE whose sentence you changed are forgotten. The workflow's page on GitHub says which, as a warning.
- Pull before you edit: SPINE may have published since.
- The workflow writes the list first and judges it after. If its last step, "Check", is red, SPINE already has your words, but
  one of them breaks a rule (a number or a fact in a text that can be changed in SPINE, for example). Put it right by hand.
- Nobody's name goes into this repository with a publication. Who pressed Publish is kept in SPINE.

## The way back

First look in `inbox/queue` on the `cms-inbox` branch and remove what waits there: it would come back with the next publication.

Before SPINE has published anything: revert the commits that brought the editor in, and push. After it has published, revert
SPINE's own commits too ("Website texts: ..."), newest first, together with the editor's, in one go:

    git log --oneline --grep='^Website texts: '

Words typed in SPINE go with them. To keep some, write them into the content files by hand first. Then tell whoever looks after
SPINE, so that the website is disconnected there.

## The preview in SPINE

A text is found on the page by its words. When two texts say the same, each keeps its own place; a text that has no place of its
own right now is shown where the same words stand. A few labels stand in a second, small place too (a link in a text, the
sentence for screen readers); there the preview keeps the old words until the text is published. What is published is always right.

## The files

| | |
|---|---|
| `kit/` | The same for every website of this kind: reading the content, checking words, publishing, proving, the preview. |
| `site.mjs` | This website's part: which texts are listed, where each one shows, what is locked and why. |
| `spine-preview.js` | What the preview needs to know about this website. |
| `extract.mjs`, `build.mjs`, `test.mjs` | The three commands. They need Node 24 and nothing installed. |
| `cms-inbox/` | What the `cms-inbox` branch holds. Copy it there once. |
| `registry.json` | Written by `extract.mjs`. It is public: nothing private belongs in a label or a reason. |

A visitor's page loads nothing from here. One line in `src/app/[locale]/layout.tsx` loads `/cms/preview.js`, and only when
the page is opened inside SPINE's own frame.
