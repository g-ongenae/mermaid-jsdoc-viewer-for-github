# Mermaid JSDoc Viewer for GitHub

A browser extension for Chrome, Firefox and Safari that finds
[Mermaid](https://mermaid.js.org/) diagrams in JSDoc comments and Markdown
files while you browse GitHub, and previews them in place: in source files,
pull requests, commits and compare views. When a diff changes a diagram, it
shows the diagram before and after.

No GitHub login, no data collected. It is the browser counterpart of the
[`mermaid-jsdoc-viewer`](https://github.com/g-ongenae/mermaid-jsdoc-viewer)
VS Code extension.

![Preview of a diagram from a JSDoc comment on a GitHub source page](docs/images/blob-preview.png)

![Before and after comparison of a diagram changed by a commit](docs/images/diff-before-after.png)

This is an independent, third-party project. It is not affiliated with,
endorsed by, or sponsored by GitHub, Inc. or the Mermaid project. "GitHub" and
"Mermaid" are used only to describe what the extension works with.

## Installation

- Chrome: [Chrome Web Store](https://chromewebstore.google.com/detail/github-mermaid-jsdoc-view/jhkfjpfhioaoopiapaipleecedggpimi)
- Firefox: [Firefox Add-ons](https://addons.mozilla.org/fr/firefox/addon/mermaid-jsdoc-viewer-for-githu/)
- Safari, or any browser from source: see [Development](docs/development.md#load-the-extension-from-source).

## Documentation

- [Usage](docs/usage.md): supported pages and files, the badges, the
  before/after view, and the limitations.
- [Architecture](docs/architecture.md): how the content script reads GitHub's
  pages, finds the diagrams and places the badges.
- [Development](docs/development.md): building, loading from source, and
  checking a change against GitHub's markup.
- [Publishing](docs/publishing.md): store packages, listings and the CI
  workflow.
- [Privacy policy](PRIVACY.md)

## License

[MIT](LICENSE)
