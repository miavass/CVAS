# CVAS — Immigrant Health Symposium website

Static site for Community Voices and Advocacy Symposium (CEPAR, Tufts University).
No framework, no build step, no dependencies. Open the files, edit them, push.

---

## Running it

**Locally:** double-click `index.html`. That is the whole process — everything
works from the file system, including the year switcher and the partner filters.

**On GitHub Pages:**

1. Push these files to the root of the repository (or into a `docs/` folder).
2. Repo → Settings → Pages → Source: *Deploy from a branch*.
3. Branch: `main`, folder: `/ (root)` (or `/docs`). Save.
4. The site appears at `https://<org-or-user>.github.io/<repo>/` within a minute or two.

Nothing needs to be compiled, so what is in the repo is exactly what is served.

---

## Editing the content

**`assets/js/data.js` is the only file you need to touch for routine updates.**
It holds every symposium year, every partner, and every resource. The pages
build themselves from it.

### Adding a new year

Copy any block in the `years:` array, change the values, and put it **last** —
the symposium page opens on the final entry. Every field is optional in the
sense that it will render whatever you give it, but leaving the `[BRACKETS]`
in place is better than deleting a field, because unfilled content shows up
highlighted instead of silently vanishing.

### Adding a partner

Copy a block in the `partners:` array. Two things matter:

- `field` drives the filter chips. Reuse an existing spelling exactly
  (`Health technology`, not `Health tech`) or you will create a near-duplicate filter.
- `years` is an array, so someone who took part twice is `['2024', '2025']` and
  will show under both.

### The `[BRACKETS]` convention

Any text in square brackets renders with a highlight, on purpose. It is a
visible to-do list for anyone looking at the site. Delete the brackets along
with the placeholder text as each piece of content arrives — when the page has
no highlights left, the content is complete.

---

## Before this goes public

- [ ] **Mission statements** for 2023, 2024 and 2025.
- [ ] **Attendance figures** and audience breakdowns per year.
- [ ] **Measurable outcomes** per year — the thing that makes the case to funders.
- [ ] **2025 content** in full: programme, keynote, what changed.
- [ ] **Partner emails**, and sign-off from each partner on their own three sentences.
      One entry (Ayesiga Herbert) carries a note to confirm his preferred description.
- [ ] **Remaining 2023 and 2025 partners** — the 2024 planning document has the full table.
- [ ] **Remaining breakout room titles** for 2024.
- [ ] **A contact email** for the footer.
- [ ] **Google Drive sharing settings.** Every resource link points at CEPAR's
      Drive. If those files are not set to "anyone with the link can view," the
      public will hit a permission wall.
- [ ] **The RSVP link.** `rsvpUrl` in `data.js` currently points at the form's
      `/viewform` address, converted from the editing link that was shared.
      Confirm it opens correctly for someone outside CEPAR before launch.

---

## What is in here

```
index.html                 Home
symposium.html             The record, with a year switcher
partners.html              Filterable partner directory
resources.html             Presentations, grouped by topic
institutionalizing.html    The work to make CVAS permanent
assets/css/site.css        All styling. Design tokens at the top.
assets/js/data.js          All content.  ← edit this
assets/js/site.js          Behaviour. Safe to load on every page.
README.md                  This file.
```

### Notes on the build

- **Structure.** One year template rather than a tab per year. Adding 2026 is
  filling in a data block; it is not a new page. This is deliberate — a site
  that gets harder to update every year is a site that stops being updated.
- **Accessibility.** Skip link, visible focus rings, real `<button>` and `<a>`
  elements for every control, `aria-pressed` on the filter chips, `aria-live`
  on regions that change, and text contrast checked against WCAG AA. The ochre
  accent is used for rules and borders only — it is too light to pass as text,
  so labels use a darkened version of it.
- **Responsive.** Single-column below 860px. The nav wraps rather than
  collapsing into a hamburger, which is fine at five items; if the nav grows,
  that decision needs revisiting.
- **Fonts** load from Google Fonts. If CEPAR would rather not depend on an
  external request, download Fraunces and Public Sans into `assets/fonts/` and
  swap the `<link>` for an `@font-face` block — the rest of the CSS references
  the `--display` and `--body` tokens and will not need changing.
- **No dark mode.** The tokens are all in `:root`, so adding a
  `prefers-color-scheme: dark` block later is a contained change.
- **No analytics, no cookies, no third-party scripts** beyond the font request.
  Worth keeping that way given who the audience is.
