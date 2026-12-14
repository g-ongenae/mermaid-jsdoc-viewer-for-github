# Usage

Documenting a flow with a ` ```mermaid ` block inside a JSDoc comment keeps the
diagram next to the code it describes, but GitHub shows it as plain text,
whether you read the source or review a diff. The extension adds a badge next
to the line number of each such block, so you can see the diagram without
leaving the page.

## Supported pages and files

| Page | Example |
| --- | --- |
| Source file ("blob") | `github.com/org/repo/blob/main/src/foo.ts` |
| Pull request, **Files changed** tab | `github.com/org/repo/pull/42/changes` or `github.com/org/repo/pull/42/files` |
| Commit | `github.com/org/repo/commit/<sha>` |
| Compare | `github.com/org/repo/compare/main...feature` |

| Files | What is scanned |
| --- | --- |
| `.js`, `.jsx`, `.ts`, `.tsx` | ` ```mermaid ` fences inside `/** ... */` JSDoc comments |
| `.md`, `.markdown`, `.mdx` | Any ` ```mermaid ` fence |

GitHub already renders the diagrams of a Markdown file in its rendered view, so
on a Markdown source page the badges appear only in the code view (`?plain=1`).
On diff pages they always appear, which helps because GitHub's rich diff for
Markdown renders the whole file rather than the changed diagram.

## Preview a diagram

1. Open a supported page and scroll to a ` ```mermaid ` block.
2. Click the badge next to the line number of its opening fence:
   - 📊 opens the diagram. Scroll to zoom, drag to pan, double-click to reset,
     or use the +/−/⟳ toolbar. **Open in Mermaid Live ↗** opens it in the
     full [mermaid.live](https://mermaid.live) editor.
   - 🔀 appears on a diff page when the diagram itself was edited, not just the
     code around it. It opens a red-tinted **Before** pane and a green-tinted
     **After** pane side by side, each with its own **Open in Mermaid Live**
     link.

Badges follow GitHub's in-page navigation and lazy-loaded diffs: they refresh as
you move between files or scroll. Light and dark themes are supported.

The toolbar popup tells you whether the current page is supported.

![The toolbar popup](images/popup.png)

## Limitations

- On diff pages, only the new side of the diff is scanned (context and added
  lines). Both the ` ```mermaid ` opener and the closing ` ``` ` must be visible
  in the hunk; the `/**` line of the comment need not be. If a commit only edits
  the body of a diagram, the opener is usually the line just above the hunk:
  click GitHub's "expand up" arrow once and the badge appears.
- A block that spans a collapsed part of the diff is not detected until that
  part is expanded. The extension never stitches lines across a gap, to avoid
  showing a corrupted diagram.
- Only the unified diff view is supported, not the split view.

## Privacy

The extension has no server and collects nothing. The text of a diagram is sent
to `mermaid.ink` (the preview image) or `mermaid.live` (the editor) only when
you click its badge or link. Nothing else on the page is transmitted. See the
[privacy policy](../PRIVACY.md).
