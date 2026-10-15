# CLAUDE.md

Browser extension (Chrome MV3, Firefox MV2, Safari) that previews ` ```mermaid `
blocks from JSDoc comments and Markdown files on GitHub source and diff pages.

## Documentation

`docs/` is the reference. Read the relevant page before changing a behaviour, and
update it in the same commit as the change.

| Need                                            | Page                                           |
| ----------------------------------------------- | ---------------------------------------------- |
| Pipeline, selectors, badge overlay, modal       | [`docs/architecture.md`](docs/architecture.md) |
| Build, load from source, verify selectors, icon | [`docs/development.md`](docs/development.md)   |
| Supported pages, limitations, privacy summary   | [`docs/usage.md`](docs/usage.md)               |
| Store packages, listings, CI secrets            | [`docs/publishing.md`](docs/publishing.md)     |

## Commands

```sh
npm install            # also generates pako_deflate.min.js and PAKO_LICENSE
npm run check          # lint + format check, as in CI
npm run lint:fix
npm run format
```

## Validating a change

There are no automated tests. A change is done when all of the following hold;
report each result, including failures.

1. **`npm run check` passes.**
2. **The extension works in a browser.** Load it from source
   ([development](docs/development.md#load-the-extension-from-source)) and check
   that the badge appears next to the line number and opens the preview, on a
   blob page and on a PR "Files changed" page, using
   [`examples/order-flow.js`](examples/order-flow.js). A change to diff handling
   is also checked on a commit page, a compare page, and a diff that edits a
   diagram (🔀 badge).
3. **Selectors are verified, never guessed.** Any change to a GitHub selector or
   payload key is confirmed against a saved, hydrated, logged-in page in jsdom,
   running the real functions of `content_script.js`
   ([how](docs/development.md#check-a-change-against-githubs-markup)). Never
   rely on memory or a `curl` of GitHub. Saved pages stay local: never commit
   them or name them in tracked files.
4. **Store constraints still hold.** No remote code, no `eval`, no permissions
   (the popup pings the content script; never add `activeTab` or `tabs`), and a
   single `https://github.com/*` content-script match. `manifest.firefox.json`
   keeps `browser_specific_settings.gecko.id` and `data_collection_permissions`.
   A Firefox build passes `npx addons-linter <dir>` with 0 errors.
5. **Privacy is disclosed.** Any new outbound request or stored data is reflected
   in `PRIVACY.md`, the popup's privacy blurb and `docs/usage.md`.
6. **The docs match** the behaviour, per the table above.

## Rules

- Edit `manifest.chrome.json` and `manifest.firefox.json`; `manifest.json` is a
  gitignored copy.
- Never edit or commit `pako_deflate.min.js` or `PAKO_LICENSE`: they are
  generated. Packaging steps run `npm install` first.
- A release bumps the version in both manifests and `package.json`.
- The name stays "Mermaid JSDoc Viewer for GitHub", with "GitHub" and "Mermaid"
  never leading, and the "not affiliated with GitHub or Mermaid" disclaimer stays
  in `README.md` and `PRIVACY.md`. The previous name was removed from the Chrome
  Web Store over a GITHUB trademark complaint.
- `icon.svg` is shared with `mermaid-jsdoc-viewer`; re-render `icons/*.png` when
  it changes.
- `content_script.js` stays a single IIFE with no modules or imports.
- Commits: `type: short description` (feat, fix, refactor, docs), title ≤ 60
  characters.
