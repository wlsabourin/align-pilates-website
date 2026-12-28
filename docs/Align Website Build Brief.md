# Align Pilates — Website Build Brief

Build a static HTML/CSS site for **Align Pilates** (alignpilates.fit), reusing the **structure and code patterns** of the Altitude Yoga site (studio.altitude.yoga, already built in this VS Code workflow) but with a **completely new look**. Same house, new interior.

Build a clean wireframe first, with all copy below in place. Copy marked **VERBATIM** must not be edited.

---

## 1. Brand

**Positioning:** A training club, not a spa. Altitude is the airy luxury hotel; Align is a heritage athletic training club, like a classic training journal or coach's guide. Serious, timeless, elegant. Not trendy, not "beige Pilates," not a neon gym.

**Voice:** A coach. Direct, a bit dry, confident, short sentences. Never begs, never hypes.

**Language rules**
- Never use the phrase "progressive overload." Always use: **more load, less stability, or more control.**
- Don't use "Same moves, harder every time" or lean on repetition; the programme is about each 50-minute class being one complete, whole-body system.
- Never name other studios or franchises.
- No intro offer, discount, or free class anywhere on the site.
- No mention of an "Intro to Pilates" class anywhere.
- Classes are **50 minutes**, capped at **7**.

**Colours** (CSS variables on `:root`) — black on a soft off-white, **no beige**
- `--ink: #0D0D0D` (text, lines, buttons, black bands)
- `--bg: #F1EFE9` (page background: soft off-white, lighter and cooler than Altitude's #EEECE6; not beige)
- `--dark: #111111` / `--on-dark: #EDEBE5` (dark highlight bands)
- `--white: #FFFFFF` (cards, hover)
- `--mute: #666666` (secondary text)
- No accent colour. Warmth comes only from the wood in the photos.

**Fonts** (Adobe Fonts web project "Align Website"). Put this in every page's `<head>`:

```html
<link rel="stylesheet" href="https://use.typekit.net/xit8bfw.css">
```

| Use | Font | CSS |
|---|---|---|
| Headlines | IvyPresto Display Light, ALL CAPS, slight letter-spacing (~0.06em) | `font-family: "ivypresto-display", serif; font-weight: 300;` |
| Subheadings / taglines | IvyPresto Display Thin Italic | `font-family: "ivypresto-display", serif; font-weight: 100; font-style: italic;` |
| Body text | Neue Haas Grotesk Text 55 Roman | `font-family: "neue-haas-grotesk-text", sans-serif; font-weight: 400;` |
| Buttons, labels, nav | Neue Haas Grotesk Text 65 Medium, small caps/uppercase | `font-family: "neue-haas-grotesk-text", sans-serif; font-weight: 500;` |

**Photos:** Use the photos in `assets/photos/` and logo marks in `assets/logos/` (file names and slots are in `Align Build Steps.md`). Photos arrive **already edited to high-contrast black and white**; do not add a CSS grayscale filter. Prefer tight crops on the work: hands on straps, feet on the footbar, springs, a shaking leg. Wide room shots only where the studio itself is the point. Every image needs descriptive alt text.

**Logo:** Existing Align logo marks, unchanged.

**Photos lead the page, like the Altitude site:** a full-bleed hero photo with the headline over it, a full-width photo strip, photo-topped columns, a class carousel with a photo per class, a photo beside the quiz call-out, and a full-bleed closing photo. Every section should carry at least one photo.

**Heritage mood (moody, vintage, high contrast)** — the preview's styles.css has all of this; copy it:
- Photos lean dark: high-contrast black and white, slight vignette at the edges (CSS adds a soft dark edge and `contrast(1.12) brightness(.92)`).
- **Printed-paper texture over the whole site:** a fine grain plus soft paper mottling over light areas (SVG noise overlays, kept very light at about 6% opacity, multiply), and light specks over the dark bands and footer (screen blend), so everything reads like ink on paper. Text is a warm ink (`#161514`), not pure black. Copy the exact CSS from the preview's styles.css.
- **Dark highlight bands**: alternate light off-white sections with near-black sections (`#111` background, `#EDEBE5` text) for contrast. Currently dark: the class carousel (home), "What anatomy-based means" (Method), Find your starting point panel, the pull quote, and the footer.
- Section labels at the top of a page/section sit over a thin double rule, like an old programme sheet.
- Photo placeholders are charcoal, not light grey, so the mood reads before real photos are in.

**Layout system:** Editorial / training-manual grid. Tight grid, thin 1px `--ink` rules between sections and rows, numbered chapters, generous but not airy spacing. Mobile-first, works at phone width with no horizontal scroll.

**Visual references:** editorial magazine layouts with thin rules (Eastoft Studio); class cards side by side with serif names and their own Book button (Rouge Pilates); tall elegant serif over B&W athletic photography (Good Form, Klub Kinetic).

---

## 2. Links

| Purpose | URL |
|---|---|
| Book now / View schedule (all booking buttons) | https://www.mindbodyonline.com/explore/locations/align-pilates-zebulon-nc |
| Quiz ("Find your starting point") | `quiz.html` — **placeholder page for now**, being built separately |
| Gift cards | https://shop.altitude.yoga/checkout/altitude/gift |
| Studio shop | https://www.shop.altitude.yoga |
| Altitude Yoga (sister studio) | https://studio.altitude.yoga |
| Altitude pricing | https://studio.altitude.yoga/pricing.html |
| Instagram | https://www.instagram.com/align_pilates_nc/ |

No Mindbody schedule widget. No class-specific or dated Mindbody links (they expire).

**Contact:** info@alignpilates.fit · Text or call (919) 421-1982 · 108 North Arendell Ave, Zebulon, NC 27597
**Photo credit:** Photos by @flicksbysavion_
**Copyright:** © 2026 Align Pilates (current site wrongly says 2035)

---

## 3. Page map and navigation

| File | Page | Nav label |
|---|---|---|
| `index.html` | Home | — (logo) |
| `method.html` | 01 The Method | The Method |
| `classes.html` | 02 The Classes | Classes |
| `day-one.html` | 03 Day One (replaces Altitude's Plan your visit) | Day One |
| `pricing.html` | 04 Pricing | Pricing |
| `about.html` | 05 About (the studio + coaches) | About |
| `quiz.html` | Placeholder | (button) |

**Nav bar (all pages):** minimal, like Altitude: links on the left (The Method, Classes, Day One, Pricing, About), the logo mark centred, and **one button** on the right: **Book now** (→ Mindbody). No quiz button in the desktop nav; the quiz lives in each page's "Find your starting point" band and in the mobile menu. Shop is footer only. Mobile: logo mark, Book now, two-line menu icon.

**Every page ends with** a "Find your starting point" call-out before the footer.

---

## 4. Home (`index.html`)

A working preview of this page exists (index.html + styles.css). Match it.

1. **Nav bar** — same structure as Altitude, so the sister studios feel related: page links on the left, the Align logo mark centred, only Book now on the right, thin black rule underneath. On phones: logo mark left, Book now, and a two-line menu icon, like Altitude.
2. **Top** — same structure as Altitude: a giant **ALIGN PILATES** wordmark (Ivy Presto Light caps, spaced) across the full width, then a full-bleed studio photo (`hero.jpg`) about 72% of the screen tall. No text over the photo.
3. **The programme** (first section) — editorial, like a magazine spread. Left: small label "No. 01 — The programme", a very large **THE ALIGN METHOD** on two lines, and the standfirst *You show up. We handle the rest.* in Thin Italic. Right: the pitch set in two narrow newspaper columns (no drop cap), then one text link (Find your starting point →). No buttons here.
   > This isn't a class you can take at any studio. The Align Method is our own programme, strength training on the reformer, created by our owner, a corrective exercise specialist, and built on anatomy. Every class keeps getting harder in three ways: more load, less stability, or more control. And with only seven people in the room, a coach is watching your form for all 50 minutes.
   Underneath, a **teaser line, not a list**: one full-width band between thin rules with *More load / Less stability / More control* in large Ivy Presto italic, and a single link on the right, **Discover the method →** (to method.html). No subheadings or descriptions here; the explanation lives on The Method page. The whole band is the link.
4. **Photo strip** — three photos edge to edge, same height, thin black lines between (`strip-1.jpg` to `strip-3.jpg`).
5. **The classes carousel** (like Altitude's "Find your practice") — headline THE CLASSES, tagline *Five ways to work one programme.*, previous/next arrows, five swipeable cards (Slow Flow, All Levels, Intermediate, Sculpt, Jump + Reformer; Candlelit is not shown on the site): photo, level label, class name, one short line. Link: See all classes →
6. **What clients say** (reviews) — centred heading: label "In their words", WHAT CLIENTS SAY, five stars and the tagline *Rated 5.0 on Google and Mindbody.* (no review counts) Below, a full-width **auto-scrolling carousel** of white review cards (rounded corners, thin grey border), edges fading out on both sides, pausing on hover; when the visitor has reduced motion on, it stops and becomes swipeable. Each card: the quote, a black circle with the initial, name (Ivy Presto caps), and source. Then two centred links: Google reviews → and Mindbody reviews →. Reviews are real, word for word, copied from the preview's index.html (11 cards from Google and Mindbody). Never write or edit a review.
7. **Find your starting point** — split band: photo (`start.jpg`) on the left, black panel on the right with the headline, *A few questions, and we'll tell you where to begin.*, and a white Take the quiz button.
8. **The guide** (numbered, thin rules, each row has a small square thumbnail photo and links to its page):
   - 01 · The Method — How the programme works.
   - 02 · The Classes — What each class does, and where to start.
   - 03 · Day One — How to start, what to expect, and answers to common questions.
   - 04 · Pricing — Drop-ins, packs, and memberships with Altitude.
   - 05 · About — The studio and your coaches.
9. **Find us** (local SEO) — split band, full width. Left: label "Find us", headline **REFORMER PILATES IN ZEBULON, NC**, the blurb, then a two-by-two info grid with thin rules (Address · Call or text · Email · Upstairs: Altitude Yoga), then a Get directions button (Google Maps). Right: full-height photo of the building (`building.jpg`). On phones the photo goes on top.
   > Align Pilates is a reformer Pilates studio in downtown Zebulon, North Carolina, on North Arendell Avenue in the same building as our sister yoga studio, Altitude. If you've been driving into Raleigh for a hard workout, you don't have to anymore. We're a short drive from Wendell and Knightdale, with small, coached classes for every level.
10. **Closing** — full-bleed photo (`closing.jpg`) with a dark overlay: READY TO TRAIN? · 108 North Arendell Ave, Zebulon · Book now.
11. **Footer** (black).

---

### SEO (every page)
- Unique `<title>` and meta description per page, each naming the page and "Zebulon, NC" (home: *Align Pilates | Reformer Pilates in Zebulon, NC*).
- One `<h1>` per page; use plain words people search for in headings where it reads naturally (reformer Pilates, Zebulon, NC).
- Canonical link and Open Graph tags (og:title, og:description, og:url, og:image once a real photo is in).
- On the homepage, LocalBusiness structured data (`ExerciseGym`) with name, address, phone, email, map coordinates, and Instagram and Mindbody links. Copy it from the preview's index.html. Don't add review or rating markup.
- Descriptive alt text on every photo; descriptive file names.
- Address and phone in the footer of every page, written the same way everywhere as on Google: 108 North Arendell Ave, Zebulon, NC 27597 · (919) 421-1982.
- After launch: submit the sitemap in Google Search Console, and make sure the Google Business Profile links to www.alignpilates.fit.

---

## 5. The Method (`method.html`)

A working preview of this page exists (method.html). Match it. Section order:

1. **Header** — label "No. 01 — The Method" over a double rule, **THE ALIGN METHOD** (two lines, very large), standfirst *One programme. Every class.* Then a full-bleed photo (`method-hero.jpg`).
2. **One complete system** (heading left, text right):
   > Most classes pick a body part or a vibe. Every Align class is planned as a whole: in 50 minutes it works your entire body, ties it together, and builds strength and stretching into the same session.
   >
   > That's why we call it a programme, not a set of classes. Nothing is in the routine by accident, and nothing is there for show.
3. **Photo strip** — three photos edge to edge (`method-strip-1.jpg` to `method-strip-3.jpg`).
4. **What anatomy-based means** — **dark band**. Lede: *Every class is planned around how your body actually works, not around what looks hard. Whichever class you book, it covers the same ground.* Then three columns:
   - 01 **Your whole body** — Core, arms and legs in every class, and the control that brings it all together.
   - 02 **Every direction** — Your spine moves every way it's designed to move, every class, so you build strength without losing mobility.
   - 03 **Strength and stretch** — Strength and mobility built into the same 50 minutes, so you leave stronger and looser at once.
5. **How you progress** — compact: lede *As you get stronger, your coach keeps every class challenging in three ways.* Three side-by-side items, each with a small square photo, numeral, title and one or two sentences:
   - i. **More load** (`method-load.jpg`) — Heavier springs and added weight, so the same move asks more of you.
   - ii. **Less stability** (`method-stability.jpg`) — A lighter spring makes the carriage less stable, so your core has to hold everything still. A plank on a light spring is often harder than on a heavy one.
   - iii. **More control** (`method-control.jpg`) — Slower, more precise, more demanding. The same move done with more control works more of you.
6. **What it adds to your training** — lede *Align isn't here to replace everything else you do. It trains what other workouts leave out.* Rows with thin rules: italic serif question on the left, answer on the right.
   - **If you're starting from scratch** — Most people stall because they don't know what to do next, so they repeat the few moves they're comfortable with. Every class here is already planned to work your whole body, and your coach tells you when you're ready to move up. The thinking is done for you: come two or three times a week, and the programme does the rest.
   - **If you lift** — Lifting builds the big movers. The reformer trains the smaller stabilisers around them, through your full range. Together, that means more balance and control under the bar, cleaner form, less back tightness, and a stronger base to lift heavier from.
   - **If you run or play a sport** — Running and sport repeat the same patterns thousands of times. We train the directions they skip: rotation, single-leg control, and the muscles that keep you balanced.
   - **If you've done big classes or apps** — In a room of thirty, or a video at home, nobody sees your form. Here a coach watches seven people for 50 minutes and corrects you as you move.
   - **If you've tried workouts that feel random** — A workout picked for novelty can skip whole parts of your body. Every Align class is built as a whole, so nothing gets left out.
7. **Pull quote** — dark band: *Fifty minutes. Your whole body.*
8. **What you walk out with**:
   > Stronger, looser, and more balanced. Clients tell us it feels like a full-body massage by the time they reach the door.
   >
   > Because every class works the whole body, it's built to help with balance, stability, and the imbalances that build up from everyday life and other training.
   >
   > *You show up. We handle the rest.*
9. **Built by Erica** — photo (`coach-erica.jpg`) + label "Where it comes from":
   > The Align Method was created by our owner, Erica, a Balanced Body comprehensively certified instructor and NASM Corrective Exercise Specialist. It honours the classical method and builds on it with strength training principles, using the reformer as a true training machine.
   Link: Meet your coaches →
10. **Find your starting point** (same split band as Home) → Footer.

**Keep internal (never on the site):** how many times each area is worked per class, and the specific spine movements by name. Don't promise pain relief or any medical result.

---

## 6. The Classes (`classes.html`)

A working preview of this page exists (classes.html). Match it.

1. **Top photo** — full-bleed photo (`classes-hero.jpg`) directly under the site's nav, before anything else.
   **Header** — label "No. 02 — The Classes", **THE CLASSES**, standfirst *Five classes. One programme.*, and the line: Every class works your whole body, capped at seven reformers. They differ in pace, intensity and equipment.
2. **Class row (tabs)** — a slim row that sticks under the nav: 01 Slow Flow · 02 All Levels · 03 Intermediate · 04 Sculpt · 05 Jump + Reformer, each with its level underneath. It shows **one class at a time**: the page opens on Slow Flow, tapping a name swaps in that class (underlined when selected), and the URL hash (e.g. `#sculpt`) opens that class directly.
3. **One chapter per class** — full width, half photo (tall) and half text, photo side alternating, background alternating light and dark (Slow Flow light, All Levels dark, Intermediate light, Sculpt dark, Jump light). Text side: "Chapter 0X" and the level over a double rule, the class name very large, the owner's description **verbatim**, a Book button (main Mindbody link). No one-line taglines.
   - At the bottom of each chapter, a "Next class: … →" link to the next rung up. **Jump + Reformer has no next link** (it's the top of the ladder; nothing loops back to Slow Flow).
   - **Slow Flow Candlelit is not shown on this page** (it's on the Mindbody schedule as a version of Slow Flow).
4. **View the schedule** button (main Mindbody link).
5. **Find your starting point** split band → Footer.

Descriptions (VERBATIM from the owner):

**SLOW FLOW** · Label: Beginner Friendly
Build core strength, balance, and mobility at a slow, controlled pace. Slow Flow gives you all the full-body benefits of reformer Pilates through gentle, low-impact, functional movement designed to support longevity and everyday strength. With just 7 reformers in the room, you get personal attention and thoughtful modifications every step of the way. While all of our classes offer modifications, Slow Flow is the best place to start if you're new to Pilates, prefer a gentler pace, or want extra care for pregnancy, a sensitive lower back, or easing back into exercise after an injury or surgery (once your doctor has cleared you to join a class).

**ALL LEVELS** · Label: All Levels
Build strength, core stability, and balance in a smooth, energizing flow. Blending classic Pilates foundations with modern, functional moves, All Levels is thoughtfully programmed for a balanced, full-body workout that improves strength, mobility, and flexibility in every class. As you build your foundation, you'll also try more dynamic Pilates moves with plenty of guidance and support. With just 7 reformers in the room, our instructors layer every exercise to meet you where you are. Whether you're newer to Pilates or pushing toward Intermediate, you'll get personal attention, thoughtful modifications, and progressions that keep you challenged.

**INTERMEDIATE** · Label: Intermediate
Take your practice to the next level with an athletic, endurance-based reformer workout built around dynamic, full-body moves. Blending classical Pilates like inversions with modern plank variations, every class uses smart programming to target your entire body, from legs and core to arms and calves. Because our classes are smaller and capped at 7, you can push yourself while still getting true coaching from your instructor. Expect to leave feeling stronger with better mobility, flexibility, and balance. Best for clients who already have a solid reformer Pilates foundation and are ready to progress beyond All Levels.

**SCULPT** · Label: Intermediate
Our signature, most athletic reformer class, designed for clients who want to feel the burn. Sculpt is a dumbbell-based workout that pairs functional strength movements like lunges and squats with the added challenge of the reformer to push your endurance and intensify the entire class. If you love a challenging, full-body strength workout, this is your class. Because we limit classes to just 7 people, you can push yourself while getting real-time coaching from your instructor. Best for clients with a solid reformer Pilates foundation who are ready for an elevated, high-energy session.

**JUMP + REFORMER** · Label: Intermediate
Bring high-energy, low-impact cardio to your reformer workout! Jump + Reformer pairs upbeat jumpboard intervals with reformer strength work to get your heart rate up while staying gentle on your joints. Expect a fun, fast-moving class that fires up your legs, glutes, and core, alongside the full-body mobility, stretching, and spinal work every Align class delivers. Best for clients who are already familiar with the reformer and ready for an Intermediate pace with faster transitions and a bigger endurance challenge.


---

## 7. Day One (`day-one.html`)

Replaces "Your First Week" / Altitude's "Plan your visit". Nav label: **Day One**. A working preview exists (day-one.html). Match it.

1. **Top photo** (`day-one-hero.jpg`, the studio windows) directly under the nav.
2. **Header** — label "No. 03 — Day One", **DAY ONE**, standfirst *Everything you need to start the programme.*
3. **Before you come** — four columns with thin rules:
   - **Finding us** — Align Pilates and Altitude Yoga are sister studios in the same building at 108 North Arendell Ave, Zebulon. Align is downstairs: look for the big glass windows with Align Pilates on them.
   - **Parking** — Free street parking all around the studio.
   - **When to arrive** — About 10 minutes before class. Please don't come more than 15 minutes early, and don't arrive right at start time, because that's when we begin.
   - **Your feet** — Grip socks or barefoot, your choice. We sell a few kinds of grip socks at the studio if you'd rather not go barefoot.
4. **Your first class** — photo (`first-class.jpg`) + text. Heading: WE'LL WALK YOU THROUGH IT.
   > Your coach walks you through setting up the reformer and how the cues work, answers your questions, and goes over any modifications or injuries before you start.
   >
   > Then it's 50 minutes, seven reformers, and a coach watching your form the whole way.
5. **Two ways to start** — **dark band**. Lede: *Starting out means different things for different people. Pick the one that sounds like you, or take the quiz and we'll suggest it.* Two columns:
   - *If you want to ease in* — **Build up gently** — Start in Slow Flow and stay there for your first few weeks, two or three times a week, until the reformer and the pace feel comfortable. Then add All Levels.
   - *If you already train* — **Learn the machine, then go** — Use your first class or two to learn the reformer: the springs, the straps, and how the cues work. Then move into All Levels and start climbing.
   Then: *Either way, your coach tells you when you're ready for the next rung.* and the ladder line *Slow Flow → All Levels → Intermediate → Sculpt → Jump + Reformer*. (A class-planner tool is parked for later; don't build it.)
6. **Questions** (accordion):
   - **I'm new. What should I book?** Take the quiz to find your starting point. If you're brand new to the reformer, we recommend starting with Slow Flow.
   - **Do you offer memberships?** Yes. We offer drop-ins, class packs, and Silver and Gold memberships shared with our sister studio, Altitude Yoga. See Pricing for details.
   - **What's the cancellation policy?** We have a 24-hour cancellation policy.
   - **How long are packages good for?** Drop-ins are valid for 30 days from purchase. 5-Class Packs last 3 months, and 10-Class Packs last 6 months.
   - **Do you require socks?** Nope! It's up to you. However, socks have to be yoga/pilates socks with grips on the bottom. We sell a few kinds of grip socks at the studio.
   - **How do class waitlists work on Mindbody?** — VERBATIM: If a class is full, you can join the waitlist. If a spot opens, Mindbody will automatically add you and send a confirmation email or notification. If you can no longer attend, please remove yourself from the waitlist to free up space for others.
   - **Are phones and filming allowed?** We ask that phones stay silenced and stowed. An hour without notifications is part of what you came for. Exceptions for medical necessity. / There is no filming during classes, but you're welcome to take a quick photo before or after class, as long as no other clients appear in the background without their permission. We keep the studio calm and private for everyone. / We take our training seriously, and it isn't for the camera. Keeping phones away is about respect for everyone in the room, and about focusing on your own work.
7. **Policies** — three columns:
   - **Osteoporosis** — VERBATIM: Group classes are not suitable for clients with osteoporosis due to the risk of spinal flexion and high-impact movements. Your safety is our priority! If you have osteoporosis, we can refer you to one-on-one private sessions to ensure safe, effective movement.
   - **Pregnancy** — We love supporting moms-to-be! Once you've been cleared by your doctor, we recommend Slow Flow. Please let us know 24 hours before your first class so we can make sure the programme works for you.
   - **Injuries & Accommodations** — Clients recovering from an injury or surgery are welcome once they've been cleared by their doctor. We recommend starting with Slow Flow. Please let us know 24 hours before your first class so we can make sure the programme works for you. Always listen to your body, and if something doesn't feel right, stop and let us know.
8. **Got more questions?** info@alignpilates.fit · Text or call (919) 421-1982
9. **Find your starting point** split band → Footer.

---

## 8. Pricing (`pricing.html`)

A working preview exists (pricing.html). Match it. **Packs are separate per studio** (Align packs are Align only); never say packs work at both studios. Memberships are the only way to book both.

1. **Top photo** (`pricing-hero.jpg`) under the nav.
2. **Header** — label "No. 04 — Pricing", **PRICING**, standfirst *Choose how you train.*, line: Drop in, grab a pack, or become a member of both studios.
3. **Classes & packs** — lede: *Results come from showing up. A pack keeps you coming back, and the 10 Pack gives you our best price per class.* Three columns:
   - **Drop-in** — $30 · One class · 30-day expiration · Buy drop-in
   - **5 Pack** — $142.50 · $28.50 a class · 3-month expiration · Buy a 5 Pack
   - **10 Pack** — featured on a black panel with a "Best for results" tag — $270 · $27 a class, our best rate · 6-month expiration · *Ten classes means you can train consistently, and consistency is what changes how you move and how strong you feel.* · Buy a 10 Pack
4. **Sister studios** — **dark band**, building photo (`building.jpg`) + text. Headline: TWO STUDIOS. ONE BUILDING. ONE MEMBERSHIP.
   > Downstairs, behind the big glass windows, Align is the training programme: reformer Pilates, coached in small classes. Upstairs, Altitude is our yoga studio, built to feel like a luxury hotel, with unheated, warm, and hot yoga plus mat Pilates and sculpt classes.
   >
   > Train at one, or bring all your movement under one roof with a membership.
   Link: Visit Altitude Yoga →
5. **Memberships** — **dark band**. Lede: *Want to add mat work to your training? A membership pairs your reformer classes downstairs with yoga, mat Pilates and sculpt upstairs, including unlimited Altitude classes on Gold.* Small: Month-to-month, renew automatically, cancel anytime.
   - **SILVER — $250/month:** 8 Align classes · 4 Altitude classes · Resets monthly · 10% off all Manduka merchandise · 1 Altitude guest pass per month · Access to the Members App
   - **GOLD — $375/month:** 12 Align classes monthly · Unlimited Altitude classes · 15% off all Manduka merchandise · 2 Altitude guest passes monthly · Access to the Members App
   - Small link: Looking for yoga only? See Altitude's memberships.
6. **The Members App** — text + three phone-shaped screenshots (copy from Altitude). Lede: Every membership includes our custom Members App, shared by Align and Altitude, built to keep your training connected and consistent. Features: **Track your progress** (first) · Book in the app (at both studios) · Connect with friends · Spots left · Bring a guest (Altitude classes only, with your monthly Altitude guest pass) · Monthly challenges. No raffle / "Studio Flight".
7. **Before you commit** (accordion):
   - **Do I have to commit to a long-term membership?** Memberships are month-to-month with no long-term commitment and renew automatically. You can cancel anytime.
   - **How do I cancel my membership?** You can cancel anytime through Mindbody, in the Mindbody app or on the Mindbody website. To avoid being charged for the next month, please cancel at least 24 hours before your renewal date. Your membership stays active through the end of your current billing period.
   - **Do Align packs work at Altitude?** No. Packs are separate for each studio: Align packs are for Align reformer classes, and Altitude packs are for Altitude. A Silver or Gold membership is the way to book both.
   - **How long are packages good for?** Drop-ins are valid for 30 days from purchase. 5-Class Packs last 3 months, and 10-Class Packs last 6 months.
8. **Find your starting point** split band → Footer.

---

## 9. About (`about.html`)

A working preview exists (about.html). Match it.

1. **Top photo** (`about-hero.jpg`) under the nav.
2. **Header** — label "No. 05 — About", **ABOUT**, standfirst *A reformer and chair Pilates studio built around real, everyday results.*
3. **The studio** — VERBATIM (current About page):
   > We're a family-owned business and are passionate about helping the community we call home. Whether you're an athlete looking to enhance performance or simply wanting to move better through life, our goal is to help you feel stronger, more balanced, and connected to your body.
   >
   > Every instructor on our team is Balanced Body educated, the gold standard in Pilates training worldwide, and we train on top-of-the-line Balanced Body Studio Reformers and Balanced Body Combo Chairs. We cap classes at seven clients, so you get the attention of private training with the energy of a small group. Modifications happen in real time, right when you need them.
   >
   > From teenagers to clients well into their 70s, from competitive athletes to those simply wanting more ease in daily life, we have a class for you.
4. **Studio photos** — four photos edge to edge (`studio-1.jpg` to `studio-4.jpg`).
5. **Your coaches** — **dark band**. Two coaches only (no other bios carry over):

**ERICA** · *Founder & Lead Instructor · Creator of the Align Method*
Erica is the owner and lead instructor, bringing hands-on expertise to every session. She's a Balanced Body comprehensively certified Pilates instructor, an NASM Corrective Exercise Specialist, and an NASM Stretching and Flexibility Coach.
Her client list spans from Division I athletes to professional football and basketball players, alongside everyday clients working to move better through daily life. That range shapes how she teaches, reading each body in the room and adjusting on the spot, whether the goal is peak performance or building strength, flexibility, and mobility.
Credentials list — *Certifications:* Balanced Body Comprehensive Pilates Instructor · NASM Corrective Exercise Specialist · NASM Stretching and Flexibility Coach. *Continuing education:* Advanced Training in Movement and Chronic Low Back Pain, Polestar Pilates (2024).

**WESLEY** · *Instructor · Marketing & Creative Director*
Wesley is a Balanced Body-educated Pilates instructor known for creating a welcoming, supportive environment where clients feel at ease from their very first class. She teaches from a strong Pilates foundation enhanced with an artist's eye, with creative sequences, curated playlists, and an atmosphere that makes every session feel as good as it works.
Pilates transformed Wesley's own relationship with movement, and that experience drives her approach to teaching today. She has trained with Erica and the Align Method for over five years, and she's passionate about helping clients discover the same joy and confidence she found, meeting each person where they are and building a workout practice that feels sustainable, energizing, and fun.

6. **View the schedule** button, then **Find your starting point** split band → Footer.

---

## 10. Footer (all pages)

Logo · Visit: 108 North Arendell Ave, Zebulon, NC 27597 · Contact: info@alignpilates.fit, (919) 421-1982 · Follow: Instagram · Sister studio: Altitude Yoga · Shop · Photos by @flicksbysavion_ · © 2026 Align Pilates

---

## 11. Reuse from Altitude vs. replace

**Reuse:** file/page structure, nav and mobile menu behaviour, section patterns (numbered cards, tier boxes, accordion FAQ, app screenshot section), Members App screenshots, footer structure, any build/version scripts.

**Replace:** all colours, fonts, imagery, copy, and the intro-offer blocks (remove entirely). Remove the temperature section and the shop product grid.

---

## 12. Open items (not blocking the wireframe)

- `quiz.html` is a "Coming soon" placeholder (links to Classes and Book now). The quiz logic is drafted in a separate prototype and will be built later.
- Confirm which Mindbody link Silver/Gold "Become a member" buttons should use (Align's main link is used for now).
- Photos are picked for every slot except the three Members App screenshots (`app-home.jpg`, `app-schedule.jpg`, `app-friends.jpg`), which still show phone-shaped placeholders. Colour photos were converted to black and white for the web copies; the full-size originals are in `originals/` (not published). Which photo sits in which slot is listed in `docs/Align Build Steps.md`.
- No photo yet of the building exterior, the glass windows with Align Pilates on them, or the jumpboard: `building.jpg` is a view out the front windows, `day-one-hero.jpg` reuses the Intermediate class photo, and `class-jump.jpg` is a reformer shot with a coach spotting. Swap in real ones when you have them (same file names).
- Logos are PNG (no SVG supplied): `assets/logos/align-mark.png` in the nav, `align-logo-white.png` in the footer, favicons from the mark.
- `quiz.html` is marked `noindex` and left out of the sitemap while it's a placeholder; remove the `noindex` line when the quiz goes live and add it to `sitemap.xml`.
- The Google Fonts fallback (Cormorant/Inter) is kept until Adobe Fonts are confirmed on the live domain. In Adobe Fonts, the "Align Website" web project must list every domain the site is served from (alignpilates.fit, www.alignpilates.fit, wlsabourin.github.io, localhost).
- The site is published by GitHub Pages; canonical, Open Graph and sitemap URLs use www.alignpilates.fit. Domain setup, same approach as Altitude: the domain and its DNS stay in Wix, `www` is a CNAME to `wlsabourin.github.io`, and `www.alignpilates.fit` is set as the custom domain in the repo's Pages settings (no `CNAME` file needed). The bare alignpilates.fit stays pointed at Wix, which forwards it to www. Leave the MX and TXT records alone (email and Google verification). Old Wix addresses forward through the pages in `redirects/`.
- The Altitude links (studio.altitude.yoga) currently fail a security-certificate check, so visitors would see a warning. Fix on the Altitude side, or point the links elsewhere.
