# Align Pilates website — notes for Claude Code

- Read `docs/Align Website Build Brief.md` (source of truth for copy, brand, links, rules) and `docs/Align Build Steps.md` (what to do, in order) before changing anything.
- The pages in this folder are the approved design. Finish them; don't rebuild them.
- Never change copy marked VERBATIM in the brief. When Wesley gives edits, update the brief too so it stays the source of truth.

## Publishing

- Every push to `main` publishes the site to GitHub Pages through `.github/workflows/pages.yml` (about a minute; see the Actions tab on GitHub).
- Pushing to `main` changes the live site, so **never push without Wesley confirming**. Prefer working on a branch and opening a pull request for anything she wants to review first.
- Before publishing a change, add an entry at the top of `CHANGELOG.md` and bump the `## x.y` version. The footer of every page shows "Version x.y · Updated <date> ET", filled in by `.github/stamp-version.sh`. Every page's footer must keep the `<!--site-version-->…<!--/site-version-->` marker, or publishing fails.
- The published site is the `.html` pages, `styles.css` and `assets/`. `docs/` and project files are not published.
- Raw photos, Photoshop files and zips stay on Wesley's computer (see `.gitignore`).
