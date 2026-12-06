# Winged Dispatch: an unofficial Hermes Agent field guide

An independent, fan-made static site about [Hermes Agent](https://github.com/NousResearch/hermes-agent): recent releases, a version diff explorer, a gallery of real plugin-catalog use cases, and recent public announcements. Every version, date and claim links to its source.

**Not affiliated with Nous Research.** This is a community site by Kyle Durepos. For authoritative information see the [project repository](https://github.com/NousResearch/hermes-agent) and [docs](https://hermes-agent.nousresearch.com/docs/).

Live: https://mojomast.github.io/hermes-agent-fansite/

## Run locally

It is plain HTML, CSS and JS with relative paths:

```sh
python3 -m http.server 8000
# open http://127.0.0.1:8000/
```

## What's inside

- `index.html`, `assets/style.css`, `assets/app.js`: the page, the theme and the widgets (release filter, diff explorer, use-case filters and search, scroll-linked trail and parallax, WebGL quicksilver background). `prefers-reduced-motion` turns motion off.
- `assets/data-releases.js`: release data generated from the GitHub release notes by `scripts/build-data.py` (re-run Dec 6, 2026).
- `assets/data-usecases.js`: hand-written summaries of real `plugin-catalog/*.yaml` entries and README community links, plus paraphrased public posts, each with a link.
- `assets/img/*.webp`: illustrations generated for this site (no people, no third-party logos).
- `scripts/check.mjs`: headless Chrome check that clicks every widget and fails on console errors or failed requests (`npm i puppeteer-core`, then `node scripts/check.mjs <url>`).

## License

Code: MIT, see [LICENSE](LICENSE). See [NOTICE](NOTICE) for trademarks and sources.
