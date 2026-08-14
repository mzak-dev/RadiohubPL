# RadioHub

Polskie stacje radiowe w jednym miejscu — a directory of Polish radio stations you can
play straight from the browser. Bilingual (PL/EN), installable as a PWA, works offline
down to the app shell.

Built with **Svelte 5** (runes) and **SvelteKit 2**, prerendered to static HTML by
`adapter-static`, and deployed to GitHub Pages.

---

## Quick start

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server with HMR |
| `pnpm build` | Prerender the static site into `build/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm check` | `svelte-check` — types and template diagnostics |
| `pnpm check:streams` | Probe every stream endpoint and print a pass/fail table |

---

## Project structure

```
src/
  lib/
    data/stations.ts        the station catalogue — single source of truth
    i18n/                   typed PL/EN message maps (no i18n dependency)
    state/                  rune modules: player, favorites, filters, locale, theme
    components/             UI, all scoped-CSS, no framework
  routes/
    +page.svelte            the directory page
    manifest.webmanifest/   generated so paths carry the deploy base
    sitemap.xml/ robots.txt/
  service-worker.ts         app-shell cache
scripts/check-streams.mjs   stream reachability checker
```

### One audio element, not thirty

Every station shares a single `HTMLAudioElement` owned by `state/player.svelte.ts`.
That is what makes the persistent now-playing bar possible, and it replaces the original
site's global capture-phase `play` listener that paused sibling `<audio>` tags.

The player is a state machine — `idle → connecting → playing`, with `error` reachable
from either. Live streams are infinite and never fire `loadedmetadata` the way files do,
so a **watchdog times out a connection attempt after 8 seconds**. Without it an
unreachable host leaves the UI on "connecting" forever, which is precisely how the old
site failed silently.

---

## Station streams

> **The stream URLs in `src/lib/data/stations.ts` have not been verified.** They were
> written in an environment with no outbound access to radio hosts. Broadcasters also
> rotate CDN hostnames, so some are likely stale.

Run the checker from a machine with normal network access:

```bash
pnpm check:streams                              # 10s timeout, 6 at a time
pnpm check:streams --timeout 15000 --concurrency 4
```

It prints a table and, on failure, the exact station ids to fix:

```
  OK   RMF FM                 412ms  audio/mpeg
 FAIL  Radio Pogoda          10002ms  timeout after 10000ms

28/29 reachable

Fix these in src/lib/data/stations.ts (one line each):
  radio-pogoda       https://waw.radiostream.pl/tuba21-1.mp3
```

Every station is one line in one file, and a broken URL degrades to a visible
"Stacja niedostępna" state rather than hanging or crashing.

All endpoints are `https://`. The original site used `http://` throughout, which modern
browsers block as mixed content on an https page — that alone stopped it working.

### Adding a station

Append to `stations` in `src/lib/data/stations.ts`:

```ts
{
  id: 'my-station',
  name: 'My Station',
  genre: 'pop',                                    // see GENRES
  stream: 'https://example.com/stream.mp3',
  tile: { initials: 'MYS', from: '#1e3a8a', to: '#3b82f6' },
  description: { pl: '…', en: '…' }
}
```

Artwork is generated from `tile` — a monogram over a two-stop gradient. Nothing is
fetched, so there are no hotlinks to rot and it still renders offline. To use a real
logo instead, drop a file in `static/img/stations/` and add `logo: '/img/stations/x.svg'`.

---

## Deployment

Pushing to `claude/svelte-refactor-gx3jj1` or `master` builds the site and force-pushes
`build/` to the **`gh-pages`** branch (`.github/workflows/deploy.yml`).

### One-time setup

After the workflow's first successful run creates the branch:

**Settings → Pages → Source: "Deploy from a branch" → `gh-pages` / `(root)`**

The site is then live at `https://mzak-dev.github.io/RadiohubPL/`.

> Why not `actions/deploy-pages`? The `github-pages` deployment environment only permits
> deployments from the repository's *default* branch unless you edit its branch policy.
> Pushing a branch avoids that constraint, so this deploys from a feature branch with no
> repository settings to change.

### Two things that will break a Pages deploy

- **`static/.nojekyll` must stay.** SvelteKit emits an `_app/` directory and Pages runs
  Jekyll by default, which strips leading-underscore paths — you get a blank page and a
  404 on every asset.
- **`BASE_PATH` must match the URL.** The site is served from a subpath, so the build
  needs `BASE_PATH=/RadiohubPL` (the workflow derives it from the repo name). Asset
  URLs, the manifest scope and the service-worker scope all follow from it.

### Moving to a custom domain

1. Set `BASE_PATH` to an empty string in `.github/workflows/deploy.yml`.
2. Update `PUBLIC_SITE_URL` in `.env` to the new origin.
3. Add `static/CNAME` containing the bare domain.
4. Point the domain's DNS at GitHub Pages.

Step 3 matters: a custom domain added through the GitHub UI writes `CNAME` directly to
`gh-pages`, and the next deploy force-push would delete it. Keeping it in `static/` means
every build reproduces it.

---

## What changed from the 2019 version

The original was a single 184-line `index.html` exported from Bootstrap Studio, plus
~370 KB of vendored jQuery, Bootstrap 4 and FontAwesome, rendering six hardcoded
stations. Beyond the rewrite, this fixes:

- `http://` streams that no https deployment could ever play
- `sampleData.js` — an unused second station list, contradicting the markup
- `id="divened"` repeated on six elements, with an empty CSS rule
- `Team-Grid.css` loaded but never used by any element
- unbalanced `<div>`s in the about/download sections
- a favicon pointing at a GitHub blob URL under a **former** org, sized
  `undefinedxundefined`
- a manifest declaring a `.png` as `image/jpeg` at `16x16`
- station logos hotlinked from wikia, wikipedia and open.fm
- dead "Google+" share buttons that were inert `<button>` elements
- a `sitemap.xml` pointing at a domain that was never wired up

Six stations became 29, and jQuery, Bootstrap and FontAwesome are gone entirely — the
icons are inline SVG and the styling is scoped component CSS.

---

## Accessibility note

Replacing native `<audio controls>` with custom controls gives up the affordances the
browser provided for free, so they are rebuilt deliberately: every control is a real
`<button>` with an `aria-label`, toggles expose `aria-pressed`, focus rings are visible
via `:focus-visible`, and player state — including failures — is announced through an
`aria-live` region rather than being communicated by colour alone.

---

Created by Mateusz Żak.
