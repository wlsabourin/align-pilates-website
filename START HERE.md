# Start here

1. Put your edited photos in `assets/photos/`, named exactly as the list in `docs/Align Build Steps.md` (for example `class-sculpt.jpg`). Any photo you don't have yet just stays a grey box.
2. Put your logo files in `assets/logos/`. SVG is best; otherwise PNG with a transparent background. Helpful names: `align-mark.svg` (the round A), `align-wordmark.svg` (the full Align logo), plus white versions if you have them (`align-mark-white.svg`, `align-wordmark-white.svg`) for the black footer.
3. Open this whole `align-website` folder in VS Code.
4. Put it on GitHub (same setup as Altitude): in VS Code, open Source Control (the branch icon on the left) and click **Publish to GitHub**. Choose a **public** repository (GitHub Pages is free for public repos, like Altitude's). Then on GitHub, open the new repository → **Settings → Pages → Source: GitHub Actions**. From then on, every push to main publishes the site.
5. Tell Claude Code:

   > Read docs/Align Website Build Brief.md and docs/Align Build Steps.md. The site is already built as a wireframe in this folder. Start with Step 1 and stop after each step for my review.

To look at the site yourself at any point, open `index.html` in your browser.
