# Align Pilates website

The Align Pilates site (alignpilates.fit), built as plain HTML and CSS.

- Pages: `index.html`, `method.html`, `classes.html`, `day-one.html`, `pricing.html`, `about.html`, `quiz.html` (placeholder)
- Styles: `styles.css`
- Photos and logos: `assets/photos/`, `assets/logos/` (web copies, published); `originals/` (full-size originals, not published)
- Brief and build steps: `docs/`

## Preview

Open `index.html` in a browser. The footer says "Local preview · not published".

## Publishing

Set up the same way as the Altitude site: every push to `main` publishes the site to GitHub Pages (about a minute; see the Actions tab). Every page footer shows the version and when it was last updated, in Eastern time, so you can always tell which version is live. The version is the top `## x.y` heading in `CHANGELOG.md`: add an entry and bump it with each change you publish. Work on a branch and open a pull request when you want a change reviewed before it goes live.

## Versions

1. Add an entry at the top of `CHANGELOG.md` with the next number (`## 1.1`, `## 1.2`, …; `## 2.0` for a redesign) and a line or two on what changed.
2. Push to `main`. The site publishes, every footer shows the new version, and GitHub tags the commit `v1.1` and creates a release with your notes (see Releases on the repo page).
3. To see or restore an old version, open it under Releases or Tags.
