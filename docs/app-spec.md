# Local-first phone app spec

A free, static web app that installs on a phone, works offline and keeps all its data on the device. No server, no accounts, no tracking.

Replace `<App Name>`, `<appname>`, `<tagline>` and `<repo>` for each new app.

## Stack

- Vite, Preact and TypeScript (strict), with `vite-plugin-pwa`
- Vitest for tests (`jsdom` and Testing Library for components)
- Plain CSS with design tokens in one file; fonts bundled with `@fontsource`, never from a CDN
- Folders: `src/domain/` (pure logic with tests), `src/app/` (components), `src/styles/`, `public/` (favicon, icons)

## Hosting on GitHub Pages

- `base: './'` in `vite.config.ts`, so it works at `https://fj9.github.io/<repo>/`.
- Relative asset paths, and hash links (`#/page`) for deep links, as Pages has no server routing.
- `deploy.yml` on push to `main`: `npm ci`, typecheck, test, build, upload `dist/`, then `actions/deploy-pages` (needs `pages: write` and `id-token: write`). `ci.yml` runs the same checks on other branches, with no deploy.
- Once per repo: Settings → Pages → Source → GitHub Actions.

## Running on a phone

- **Manifest:** `name`, `short_name`, `description`, `theme_color`, `background_color`, `display: 'standalone'`, `start_url: '.'`, icons at 192 and 512 (512 also `maskable`).
- **iOS tags** in `index.html`: `apple-touch-icon` (180), `apple-mobile-web-app-capable`, `apple-mobile-web-app-title`, plus viewport and `theme-color`.
- **Icons:** one `favicon.svg`, rendered to PNG by a `sharp` script. Keep art inside the central 80%.
- **Offline:** Workbox precaches `js`, `css`, `html`, `woff2`. Other linked files (e.g. PDFs) go in `navigateFallbackDenylist`.
- **Updates:** `registerType: 'prompt'`. Show "A new version is ready" with **Later** and **Reload**, and say saved data is kept.
- **Layout:** phone first (single column, 600px max), then widen for desktop. Touch targets 44px or more; respect safe-area insets.
- **Settings:** light, dark or same as phone, and text size, applied by a small inline script before first paint (no flash).

## Data stays on the device

- Everything lives in `localStorage`. Nothing is sent anywhere.
- Every key starts with `<appname>`, as all apps on `fj9.github.io` share one storage area.
- Version each record (`{ v: 1, ... }`) and check its shape on load.
- Wrap reads and writes in `try/catch` (private mode can fail) and fall back to empty defaults.
- Pass storage into functions (`storage = globalThis.localStorage`) so they can be tested.
- Browsers can clear site data, so offer **Save a copy** (JSON download) and a way to restore it.

## Page layout

- **Header:** logo, app name, tagline, menu button top right.
- **Tabs:** the main sections. **Menu:** Settings, Help, About.
- **Footer** on every page.

## Footer

One line: name on the left, tip link in the middle, About on the right.

```tsx
<footer class="app-footer">
    <span>Made by fj9</span>
    <a href="https://ko-fi.com/fjnine" target="_blank" rel="noopener noreferrer">Tip me on Ko-fi</a>
    <button type="button" class="link" onClick={() => setTab('about')}>About</button>
</footer>
```

```css
.app-footer { display: grid; grid-template-columns: minmax(max-content, 1fr) auto minmax(max-content, 1fr); white-space: nowrap; align-items: center; gap: 8px; padding: 12px 24px; border-top: 1px solid var(--line); color: var(--muted); font-size: var(--fs-sm); }
.app-footer > :first-child { justify-self: start; }
.app-footer > :last-child { justify-self: end; }
.app-footer a, .app-footer .link { font: inherit; font-weight: 600; line-height: 1.4; padding: 4px 2px; }
```

## About page

One panel per heading, in this order. Text in `[brackets]` is written fresh for each app.

### About <App Name>

*<tagline>*

Hi, I'm Frankie, (fj9 on GitHub). <App Name> is a free [what it is] that [what it does for you].

### Why I made it

[The problem, what other apps get wrong, and who I wanted to be able to use it. Plain words.]

### Who it's for

[Who will get the most from it, and any limits on what it covers.]

### How much to trust [the results]

[What is an estimate, and what to rely on instead.]

### Your data

Everything you log stays on your device. There's no account, no tracking, and nothing is sent anywhere.

### Thanks and credits

- [Inspiration and sources, saying if I'm not affiliated with them.]
- The code is on [GitHub](https://github.com/fj9/<repo>) if you'd like to take a look.
- **Licences.** The code is open source under the [MIT licence](https://github.com/fj9/<repo>/blob/main/LICENSE), copyright fj9. [Fonts and their licences.] Making it work offline relies on Workbox, which is MIT licensed too.
- If you find it useful and fancy saying thanks, you can [tip me on Ko-fi](https://ko-fi.com/fjnine). It's entirely optional, and everything stays free either way.
- Version number, small, taken from `package.json` at build time (`__APP_VERSION__`).

External links open in a new tab with `rel="noopener noreferrer"`.

## Done when

- [ ] Typecheck, tests and build pass
- [ ] It loads from the GitHub Pages address
- [ ] It installs to the home screen on iPhone and Android
- [ ] It works in aeroplane mode, and data survives a reload
- [ ] The update prompt appears after a new deploy
- [ ] The footer and About page are in place
