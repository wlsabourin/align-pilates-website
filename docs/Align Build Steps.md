# Align Website — Build Steps for Claude Code

The site is **already built as a working wireframe**: every page, the styles and the copy are in this folder. Your job is to finish it, not rebuild it.

- `docs/Align Website Build Brief.md` is the source of truth for copy, brand, links and rules. Read it first.
- The `.html` files and `styles.css` in this folder are the approved design. Keep their layout and wording.

Work one step at a time. At the end of each step, **stop, summarize what you changed, list anything you weren't sure about, and wait for my OK.** Never change copy marked VERBATIM in the brief. If I give edits, apply them and update the brief so it stays the source of truth.

---

## Folder

```
align-website/
├── index.html  method.html  classes.html  day-one.html
├── pricing.html  about.html  quiz.html      ← pages (approved wireframe)
├── styles.css                               ← all styles
├── assets/
│   ├── photos/   ← edited black-and-white JPEGs, named by slot (list below)
│   └── logos/    ← Align logo files
└── docs/
    ├── Align Website Build Brief.md
    └── Align Build Steps.md
```

## Photos

- Photos are **already edited** (black and white, grain, contrast). Don't add any CSS filter to them.
- Each page fills its photo boxes automatically from `assets/photos/` by file name (a small script at the bottom of each page). A missing file stays a grey box. For launch, swap that script for plain `<img>` tags with the same file names and alt text (the alt text is in the note inside each box), with `loading="lazy"` on everything below the top photo.
- Resize anything wider than 2400px, and keep each file under about 500 KB.

**Shot list (file names Claude Code should look for):**

| File | Where it's used | What it should show |
|---|---|---|
| `hero.jpg` | Home, big photo under the wordmark | Already in place |
| `strip-1.jpg` to `strip-3.jpg` | Home photo strip | Close crops: feet on footbar, springs, plank on the carriage |
| `start.jpg` | Home, Find your starting point | Coach guiding a client |
| `closing.jpg` | Home, closing (full-bleed, dark overlay) | The studio, wide |
| `method-hero.jpg` | Method, header (full-bleed) | Coach adjusting a client's form |
| `method-strip-1.jpg` to `method-strip-3.jpg` | Method, photo strip | Close crops of class: plank, hands on straps, coach adjusting |
| `method-load.jpg` | Method, More Load (small square) | Springs being loaded / heavy work |
| `method-stability.jpg` | Method, Less Stability | Plank or lunge on the carriage |
| `method-control.jpg` | Method, More Control | Slow, precise movement, hands or feet |
| `classes-hero.jpg` | Classes, header (full-bleed) | A full class on the reformers |
| `class-slow-flow.jpg` | Classes chapter (tall) and Home carousel | |
| `class-all-levels.jpg` | Classes chapter (tall) and Home carousel | |
| `class-intermediate.jpg` | Classes chapter (tall) and Home carousel | |
| `class-sculpt.jpg` | Classes chapter (tall) and Home carousel | Dumbbells on the reformer |
| `class-jump.jpg` | Classes chapter (tall) and Home carousel | Jumpboard |
| `about-hero.jpg` | About, header (full-bleed) | The studio interior, wide |
| `studio-1.jpg` to `studio-4.jpg` | About, studio grid (studio-1 is also a Home guide thumbnail) | The space: wood, black vinyl, cream walls |
| `pricing-hero.jpg` | Pricing, header (full-bleed) | Reformers lined up in the studio |
| `building.jpg` | Home guide thumbnail, Home Find us, Pricing sister studios | Building exterior or stairwell |
| `coach-erica.jpg` | About | Portrait |
| `coach-wesley.jpg` | About | Portrait |
| `day-one-hero.jpg` | Day One, header (full-bleed) | The studio's glass windows with Align Pilates on them |
| `first-class.jpg` | Day One, Your first class | Coach showing a new client the reformer setup |
| `first-week.jpg` | Home, guide thumbnail | Studio or class, welcoming |
| `app-home.jpg`, `app-schedule.jpg`, `app-friends.jpg` | Pricing, Members App (phone-shaped) | App screenshots, same as on the Altitude site |

**Photos in place (launch, Dec 2026)** — originals are in `originals/Align Website 2027 JPG Photos/` (not published):

| Slot | Original |
|---|---|
| `hero.jpg` | already in place (IMG_0459, black and white) |
| `strip-1.jpg` · `strip-2.jpg` · `strip-3.jpg` | IMG_0460 · IMG_0301 · IMG_0008 |
| `start.jpg` | Photo Apr 28 2025, 12 54 46 PM |
| `closing.jpg` | Photo Apr 28 2025, 8 50 58 AM |
| `method-hero.jpg` | IMG_0063 |
| `method-strip-1.jpg` · `-2` · `-3` | IMG_0058 · IMG_0135 · Photo Apr 28 2025, 9 42 27 AM |
| `method-load.jpg` · `method-stability.jpg` · `method-control.jpg` | Photo 9 41 03 AM · Photo 12 44 25 PM · IMG_0265 |
| `classes-hero.jpg` | IMG_0236 |
| `class-slow-flow.jpg` · `class-all-levels.jpg` · `class-intermediate.jpg` · `class-sculpt.jpg` | the four files you named for each class |
| `class-jump.jpg` | Photo Apr 28 2025, 9 58 43 AM (no jumpboard photo yet) |
| `about-hero.jpg` | Photo Apr 28 2025, 9 16 53 AM |
| `studio-1.jpg` · `-2` · `-3` · `-4` | Photo 9 42 58 AM · IMG_0024 · Photo 9 52 29 AM (Combo Chair) · IMG_0001 (chandelier) |
| `pricing-hero.jpg` | IMG_0222 |
| `building.jpg` | Photo Apr 28 2025, 1 04 16 PM (view out the front windows; no exterior photo yet) |
| `coach-erica.jpg` · `coach-wesley.jpg` | Coach Erica · Coach headshot wesley |
| `day-one-hero.jpg` | intermediate class (no photo of the lettered windows yet) |
| `first-class.jpg` · `first-week.jpg` | Photo 12 54 15 PM · Photo 10 04 08 AM |
| `app-home.jpg` · `app-schedule.jpg` · `app-friends.jpg` | still needed |

To swap a photo: export it at most 2400px wide and under about 500 KB, in black and white, with the same file name, into `assets/photos/`. If the crop needs moving, change the `object-position` on that `<img>`.

---

## Step 1 — Check the folder

- List which photo files are present and which slots are still missing.
- List the logo files and their formats.
- Open every page and confirm nothing is broken.

**Stop for review.**

## Step 2 — Logos and fonts

- Replace the round "A" placeholder in the nav with the Align logo mark from `assets/logos/` (SVG preferred), on every page. Put the full Align wordmark in the footer in place of the text "ALIGN". Keep the big "ALIGN PILATES" wordmark at the top of the homepage as type unless I say otherwise.
- Add a favicon from the logo mark.
- Fonts already load from Adobe Fonts (`https://use.typekit.net/xit8bfw.css`). Confirm Ivy Presto and Neue Haas show. Note: in Adobe Fonts, the "Align Website" web project must list the site's domain (alignpilates.fit) and localhost for testing, or the fonts won't load.

**Stop for review.**

## Step 3 — Photos in place

- Go page by page and check each photo sits well: crop focus (`object-position`) so faces and the work aren't cut off, and no photo looks stretched.
- Replace the auto-fill script with real `<img>` tags (see Photos above).

**Stop for review.**

## Step 4 — Clean-up for launch

- Remove the Google Fonts fallback link (Cormorant/Inter) once Adobe Fonts are confirmed, or keep it only as a fallback.
- Add an `og:image` (use `hero.jpg`) to every page.
- Add `sitemap.xml` and `robots.txt`.
- Keep `quiz.html` as the "Coming soon" placeholder.

**Stop for review.**

## Step 5 — Final check

- Every link works and goes where the brief says. No dated or class-specific Mindbody links.
- Search the whole site for: "progressive overload", "Same moves", "Intro", "intro offer", "Carolyn", "Candlelit", "2035", "raffle", "Studio Flight", "packs bought at either studio". None should appear.
- Every page works at phone width with no sideways scrolling.
- Every image has alt text.
- List any open items left.
