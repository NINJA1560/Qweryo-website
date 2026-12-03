# Font Lab (dev only)

A switcher and a specimen page for trying five bilingual font pairings on the real site.
Nothing here reaches production: `src/main.tsx` loads this folder only while `import.meta.env.DEV` is true.

## Open it

- Run the dev server and open the site. The "גופנים" button in the bottom corner opens the switcher.
  A click applies a pairing, the choice is kept in `localStorage`, and "איפוס" brings today's fonts back.
- `/font-lab` shows the five pairings one under the other, each as a wide view next to a 390px frame.

## How it works

The site reads its fonts from four roles in `src/index.css`:
`--font-he-display`, `--font-he-body`, `--font-en-display` and `--font-mono`.
A pairing puts its four values on `<html>`, loads its own stylesheets and switches the site's Google Fonts
link off, so the page has exactly the weights that pairing loads: the same state locking it leaves behind.
`presets.ts` holds every family, weight, URL and value.

## Lock a pairing

Say the choice is preset X in `presets.ts`.

1. `src/index.css`: write X's four `vars` over today's values. `--font-mono` sits in `@theme`, the other
   three in the `:root` block right under `@theme inline`.
2. `index.html`: replace the `href` of the Google Fonts `<link>` with X's `google` URL, as it is.
   It already carries Amatic SC for `--font-hand`.
3. Presets B and D only: add one `<link rel="stylesheet">` for each URL in X's `fontshare`, and before
   them `<link rel="preconnect" href="https://api.fontshare.com" />` and
   `<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin />`.
4. Delete `src/dev/` (this folder is all it holds). In `src/main.tsx` delete the `if (import.meta.env.DEV)`
   block and keep `root.render(app)`.
5. `npx tsc --noEmit`, then `npm run build`.
6. The root `README.md` names today's three families in one line. Update it.

## Good to know before locking

- **Weights.** The site's components ask for 400, 500, 600, 700 and 800. A pairing that does not load one
  of them gets the nearest weight it does load, and that is what the lab shows. To keep a weight, add it
  to the URL in step 2.
- **Fontshare takes one family per URL.** Its API caches a response under the first `f[]` alone, so a
  second family in the same URL can come back missing. It also answers 200 with an empty stylesheet for
  a weight that does not exist. Check a changed URL by opening it.
- **Preset D.** Satoshi takes the Latin role. Instrument Serif is an accent, and only the specimen page
  shows it: the site has no accent role. Without one, `&family=Instrument+Serif:ital@1` can go.
- **Mono.** Nothing on the site is set in mono yet, so a pairing's mono family shows on the specimen page only.
- **Clash Display (preset B)** has a very narrow word space. "QWER Control" reads almost as one word.
- `--font-hand` keeps "Heebo" as its second name. It matters only for a glyph Amatic SC lacks.
