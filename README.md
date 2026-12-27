# React Architecture Diagrammer: Text to Mermaid Sketch

Next.js sketch that turns a plain English system description into Mermaid syntax and renders it as a zoomable SVG diagram.

Full write-up: https://muhammadrauf.com/react-architecture-diagrammer-text-to-mermaid/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, the model, and Mermaid rendering were not run.

With no model key, every prompt returns the same fixed AWS diagram, CloudFront, S3, API Gateway, three Lambdas, DynamoDB, with no mock label in the interface. Do not present that picture as generated from your description.

Model output is never validated. The server strips markdown fences only when the reply starts with them, never parses the Mermaid, and never retries or repairs. In the renderer, the Mermaid render promise has no rejection handler, so syntax errors bypass the React error boundary and leave a blank or stale canvas. Every render uses the same fixed diagram id, and no explicit Mermaid security level is set before injecting SVG as HTML.

There is no code editor, SVG or PNG export, history, share link, diagram type or direction control, templates, or cloud icons. Copy returns raw Mermaid text only, even when rendering failed.

The app cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS config, TypeScript config for the path alias, lockfile, or tests, and the generation route contains escaped template literals. The route has no authentication, rate limit, or prompt type and length validation, and returns provider error messages to the client.

## What exists

- Architecture prompt textarea with keyboard shortcut
- Generate button and loading state
- Mermaid SVG renderer with error boundary card
- Zoom, pan, reset, and copy raw code controls
- Model prompt asking for strict Mermaid syntax

## Installation

```bash
git clone https://github.com/muhammadrauf786/React-Architecture-Diagrammer.git
cd React-Architecture-Diagrammer
npm install
npm run dev
```

The documented start will fail until syntax and launch config files are repaired. Do not expose the generation route publicly without authentication and rate limits.

## Safer build order

1. Repair syntax, root layout, styling config, path alias, lockfile, and tests.
2. Label mock mode in the response and interface.
3. Strip fences anywhere, parse Mermaid on the server, one repair retry with the parser error.
4. Catch render rejections, keep last good diagram with warning, unique render id, explicit strict security level.
5. Editable code pane, SVG and PNG export, history, share links, diagram type controls.
6. Authenticate and rate limit the route, validate prompt, keep provider errors server side.

## Testing

Needed coverage: mock labelling, fenced and prose wrapped replies, invalid syntax repair, render rejection keeping last good diagram, unique render ids, copy failure, route rate limiting.

## Limitations

- Fixed unlabelled mock diagram for every prompt without a model key
- No Mermaid validation or repair, async render errors bypass the boundary
- No editor, export, history, share links, or diagram type controls
- Broken route syntax and missing launch config, no lockfile or tests
- Open unauthenticated generation route with weak input validation

## Contributing

See CONTRIBUTING.md. Synthetic architecture descriptions only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
