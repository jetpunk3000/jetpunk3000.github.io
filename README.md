# jetpunk3000.github.io

Evgenii's personal site. Static HTML/CSS, no framework, no build step, no trackers.

**Live:** https://jetpunk3000.github.io/

## Structure

```
/                         homepage: who I am, what I build, the agent team, Let's talk
├── index.html
├── assets/               homepage stylesheet + artwork
├── llms.txt              about me + page index (llms.txt convention)
├── about.json            machine-readable Person profile (schema.org vocabulary)
├── sitemap.xml           root + /grok-builders/ (+ machine-readable files)
├── robots.txt            allow all
├── 404.html              GitHub Pages 404
├── favicon.ico
├── .nojekyll             serve files as-is (no Jekyll)
├── set-base-url.sh       change the base URL everywhere
└── grok-builders/        Grok for Builders application deck (self-contained, relative paths)
    ├── index.html, assets/
    └── llms.txt, application.json, application.md
```

## Add a new page

1. Create a folder at the root, e.g. `my-project/`, with its own `index.html` and `assets/` (relative paths; link home with `href="../"`).
2. Link it from the homepage where it fits.
3. Add its URL to `sitemap.xml` and a line to the Pages list in `llms.txt` (and `pages` in `about.json`).

## Contact

Proposals go to GitHub Discussions: https://github.com/jetpunk3000/jetpunk3000.github.io/discussions. Enable Discussions in the repo settings at publish.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy

GitHub **user site**: the repo must be named `jetpunk3000.github.io`. Push to `main`, then Settings → Pages → Deploy from branch → `main` / root, and Settings → General → Features → Discussions.

## Rules for content

The only number on the site is the size of the agent team (40–60 in parallel). No performance figures, no private repo names, no keys, addresses or server details. Personal site, not affiliated with xAI.
