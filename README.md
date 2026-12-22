# Align Pilates Website

Source for the Align Pilates website, published with GitHub Pages.

## Live site

https://wlsabourin.github.io/align-pilates-website/

## How publishing works

- Everything in the root of the `main` branch is served as a static site.
- `index.html` is the home page.
- Push to `main` and GitHub Pages redeploys in about a minute.
- `.nojekyll` makes Pages serve files as they are, without Jekyll processing.

## Custom domain (optional)

To use your own domain (for example `alignpilates.com`):

1. Add a `CNAME` file to the repo root containing just the domain.
2. At your DNS provider, point the domain to GitHub Pages
   (A records for the apex domain, or a CNAME record for `www` → `wlsabourin.github.io`).
3. In **Settings → Pages**, enter the domain and turn on **Enforce HTTPS**.
