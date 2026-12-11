# Color Accessibility Studio

Compare WCAG contrast pairs, preview text sizes, and export accessible color tokens.

**Language:** TypeScript · **License:** MIT · **Data:** Local by default

## What it does

- WCAG relative luminance and contrast ratios
- AA/AAA normal and large text checks
- Live preview, luminance meters, foreground suggestions, color swapping and CSS tokens

## Requirements

Node.js 22+ and npm; Python 3 for the optional local HTTP server.

## Install, validate, and run

```sh
npm install --ignore-scripts
npm test
npm start
```

Open http://127.0.0.1:8080 in a modern browser. TypeScript source compiles to `dist/` when running `npm test` or `npm run build`. Choose a contrast target to suggest a nearby foreground shade or tint against the existing background. Apply it to the preview before exporting your colors. [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Usage and examples

See [docs/usage.md](docs/usage.md) for a walkthrough and [docs/architecture.md](docs/architecture.md) for implementation details. Tests are deterministic and do not require an exchange, paid API, external model, microphone, or private data.

## Boundaries

Contrast ratio checks are only one part of accessibility; they do not certify full WCAG conformance.

## Privacy

No analytics or accounts are built in. Local file tools process only the paths you supply. For model-server and weather apps, the interface and usage guide identify the destination and the data sent. Do not commit personal input files, model credentials, or generated recordings.

## Development

Run the validation commands above before submitting changes. GitHub Actions runs these checks on pushes and pull requests. See the workflow for the reproducible toolchain. A successful workflow verifies the tested paths; manual audio-device behavior is documented separately.
