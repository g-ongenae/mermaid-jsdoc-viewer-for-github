# Development

## Build

Requires [Node.js](https://nodejs.org/) 26 or later.

```bash
npm install
```

`npm install` runs `npm run build` (`postinstall`), which copies
`node_modules/pako/dist/pako_deflate.min.js` to `pako_deflate.min.js` and
pako's license to `PAKO_LICENSE`. The manifests load `pako_deflate.min.js`
directly, so the extension does not load without it. Both files are gitignored:
run `npm run build` again whenever they are missing. There is no other build
step; every other file is loaded as is.

To upgrade pako, change its version in `package.json` and run `npm install`.
`PAKO_LICENSE` is copied fresh each time.

## Commands

```sh
npm run build          # regenerate pako_deflate.min.js and PAKO_LICENSE
npm run check          # lint + format check, as in CI
npm run lint           # oxlint
npm run lint:fix       # check classic script syntax, then run Oxlint fixes
npm run format         # oxfmt --write
npm run format:check   # oxfmt --check
```

## Load the extension from source

The extension ships two manifests. Copy the one for your browser to
`manifest.json` (gitignored); the two source manifests are the ones to edit.

| File | Browser | Manifest version |
| --- | --- | --- |
| `manifest.firefox.json` | Firefox | V2 |
| `manifest.chrome.json` | Chrome, Edge, Brave | V3 |
| `manifest.chrome.json` | Safari (through Xcode) | V3 |

### Firefox

1. `npm install`
2. `cp manifest.firefox.json manifest.json`
3. Open `about:debugging`, then **This Firefox** → **Load Temporary Add-on**.
4. Select `manifest.json`.

The extension stays loaded until Firefox closes.

### Chrome, Edge, Brave

1. `npm install`
2. `cp manifest.chrome.json manifest.json`
3. Open `chrome://extensions` and enable **Developer mode**.
4. Click **Load unpacked** and select the repository folder.

### Safari

Requires macOS and Xcode 12 or later.

1. `npm install`
2. `cp manifest.chrome.json manifest.json`
3. Convert the extension, then build the generated project in Xcode (⌘B):

   ```bash
   xcrun safari-web-extension-converter /path/to/mermaid-jsdoc-viewer-for-github --project-location ./safari-extension
   ```

4. Enable **Mermaid JSDoc Viewer for GitHub** in **Safari → Settings →
   Extensions**.

Safari refuses unsigned extensions until you enable **Develop → Allow Unsigned
Extensions**, again after each restart. Show the **Develop** menu with **Safari
→ Settings → Advanced → Show features for web developers**.

## Try it

Open [`examples/order-flow.js`](../examples/order-flow.js) on GitHub and click
the 📊 badge next to its ` ```mermaid ` line. For the 🔀 view, open a commit or
PR that edits that diagram.

## Check a change against GitHub's markup

GitHub's DOM is not a public API. An earlier version's diff selectors were
taken from a `curl` of a GitHub page: the unauthenticated, script-less response
used a different rendering path from a real session, and the selectors were
wrong. Never guess selectors from memory or from `curl`.

1. In a logged-in browser, open the page, then in DevTools right-click `<html>`
   → **Copy** → **Copy outerHTML**. A **Save Page As → Webpage, HTML only** also
   works once the page has finished rendering.
2. Keep the saved page local and untracked. Do not commit it or name it in the
   docs.
3. Load it in [jsdom](https://github.com/jsdom/jsdom) together with
   `pako_deflate.min.js` and `content_script.js`, then count
   `#gmjv-badge-layer .gmjv-badge`. Running the real
   `findMermaidBlocksFromNumberedLines`, `getDiff*` and `getBlob*` functions is
   the quickest way to check the three diff markups after a GitHub change.

A page saved before React rendered the diff tables contains the diff only as
JSON, in `script[data-target="react-app.embeddedData"]` →
`payload.pullRequestsChangesRoute.diffContents[].diffLines`, and only for the
first few files. It shows which lines a hunk holds but cannot validate DOM
selectors. Commit pages are similar: `commitRoute.diffEntryData[].diffLines`
only holds the hunk lines, so a fence hidden above a hunk cannot be recovered
from it.

## Icon

`icon.svg` is the same file as `assets/icon.svg` in
[`mermaid-jsdoc-viewer`](https://github.com/g-ongenae/mermaid-jsdoc-viewer):
keep the two in sync. Chrome rejects SVG icons, so the manifests reference
`icons/icon-{16,32,48,96,128}.png`, which are committed. Re-render them whenever
the SVG changes. The SVG draws `/**` and `*/` in `DejaVu Sans Mono`, so the
renderer needs that font, for instance `@resvg/resvg-js` with the TTFs of the
`dejavu-fonts-ttf` package, or the text silently disappears.
