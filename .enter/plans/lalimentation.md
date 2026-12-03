# L'alimentation — your shared family cookbook

## What this will be

A warm, homey web app that holds the recipes you and your mother actually cook, keeps track of what's in the fridge, plans the week's meals, and keeps a dated kitchen journal where you can drop links to recipes you want to try. Both of you use your own account and share one kitchen, so each recipe shows who added it and who cooked it last.

You asked for English and French, so every screen has a language switcher and both languages are written as real copy, not placeholder translations. The app is called **L'alimentation**, with an original hand-drawn-style logo.

## The rooms of the app

- [ ] **The cookbook** — a photo-led grid of recipe cards (photo, title, who added it, cook time, tags), searchable by name, ingredient or tag. Opening a recipe shows ingredients with tick-off checkboxes, numbered steps, servings you can scale, your notes, "I cooked this" stamped onto today's journal, and an "Edit" path.
- [ ] **Adding a recipe by hand** — upload a dish photo, write ingredients and steps, set servings and times, add tags and a source link. A new recipe is saved to the shared kitchen, so it appears for your mother too.
- [ ] **Adding a recipe from a link (YouTube, Pinterest, Instagram, a blog)** — paste the link, and the app fetches the title, thumbnail and caption/description it can reach, then AI turns that text into a tidy ingredient list and steps you review and adjust before saving. It is a draft, never saved silently. You can also paste text yourself (a caption, a transcript from YouTube's "Show transcript", a note from Pinterest).
- [ ] **When a link can't be digested** — the app says plainly what it could not read and keeps the link plus whatever you pasted, instead of inventing ingredients. No fake success.
- [ ] **The fridge (Le frigo)** — add what's in the fridge, freezer or cupboard with quantity, unit, category and optional use-by date. Quick-add suggestions for staples, "use me soon" ordering by date, consume/remove in one tap, and separate pantry/freezer areas.
- [ ] **Cook from your fridge** — recipes ranked by how many of their ingredients you already have, with the missing ones listed and a tap to add them to the shopping list. Matching is by ingredient name, so it tells you honestly which ingredients were not recognized.
- [ ] **The week (Le planning)** — a seven-day board with breakfast, lunch, dinner and snacks; assign a recipe to a slot, move or replace it, and see today's plan at a glance.
- [ ] **Shopping list** — built from the planned recipes, quantities combined, with anything already in the fridge shown as "already have it" and tickable. Items persist with the plan.
- [ ] **The journal (Le journal)** — a dated page per day where you can add a note, a link you want to cook later, or mark a recipe as cooked. A simple calendar strip shows the days that have something on them. This is the day tracking you asked for.
- [ ] **The shared kitchen** — an invite code your mother enters once to join your kitchen. A household page shows members, the invite code, and who added what.
- [ ] **Accounts** — separate accounts with email and password, plus the standard sign-in, sign-up and password reset. The shared kitchen is only visible to its members; the public sees the welcome page and nothing else.
- [ ] **Bilingual** — English and French with a persistent switcher, both complete across all screens, dates shown in the chosen language.
- [ ] **The welcome page** — a public, indexable page with the logo, the story of the shared cookbook, a warm photo collage and a sign-in call to action.

## Look and feel

Cream paper background, terracotta and soft rose accents, sage green for the fridge, generous rounded corners, a little hand-written warmth in headings and small kitchen doodles. Recipe photos are the visual anchor. An original SVG logo — a little cooking pot with rising steam and a heart — plus favicon; one or two warm kitchen illustrations for the welcome page. Typography uses locally hosted licensed fonts, so nothing depends on an outside font service. All screens work on a phone, since that's where you'll add photos.

## Access, privacy and data

- Each kitchen is isolated: members can read and change only their own kitchen's recipes, fridge, plans and journal. Membership is checked by the backend, not just by hiding buttons.
- Recipe photos live in private storage, readable only through short-lived links for signed-in members of that kitchen.
- Invite codes are unguessable and can be regenerated; revoking a code stops new joins.
- Joining or leaving is a one-time action; leaving removes access but keeps the recipes for the kitchen.
- No public recipe pages, following, comments or sharing outside the kitchen.
- The welcome page is the only page indexed by search engines; all kitchen pages are excluded from search results.

## Constraints and honest limits

- **YouTube step extraction is best-effort.** The app can reliably read a video's title, thumbnail and description. YouTube does not reliably hand over full transcripts to outside apps, and if it can't, the app tells you and asks you to paste the transcript or description. It will never present a guessed recipe as read from the video.
- **Photo upload is a dish photo.** The app does not read text from photos, so a screenshot of a recipe is not converted into ingredients automatically; use the paste-text path for that.
- **AI requires activation.** Link digestion runs through the project's AI Integration and is switched on after the first preview, with your approval; model usage is charged through that integration. Until then, the button is shown as not yet connected rather than faking a result.
- **Shared access is real, not a demo.** Recipes, fridge items and plans are stored in Enter Cloud so both of you see the same kitchen from different devices.
- **GitHub**: Enter publishes this site; I can't push to your GitHub. Use **Download Code** in the project menu and push that repository yourself, as you chose.
- **Not included**: native phone apps, offline mode, public/social recipe feeds, payments, barcode scanning and OCR of recipe photos.

## How it gets built

1. **First preview**: the welcome page and the full app interface — cookbook, recipe page, add-by-link, fridge, week plan, journal — with clearly labeled sample data so you can judge the design and the flow. Nothing pretends to save at this point.
2. **Then, without waiting**: real accounts and shared kitchen, database and photo storage, live saving, the AI link import, bilingual copy for every screen, and verification of the whole flow including a second account joining by invite code.

If a step can't be verified safely, it is reported as unverified rather than described as working.
