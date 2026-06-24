# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

清和食事志 is a **static, framework-free, zero-build single-page website** — a student-maintained campus food guide for 清和大学 (Qinghe University). All content (25 stores, warning wall, TOP5 picks) ships as inlined data. The only "backend" is the browser's `localStorage` for the guestbook.

There is **no build step, no package manager, no bundler, no test suite, no linter**. Edits to HTML/CSS/JS take effect on page reload.

## Running it

```bash
# Preferred for debugging (lets you read source cleanly):
python3 -m http.server 8765   # → http://localhost:8765/

# Or just double-click index.html — it works over file:// because data is inlined (see below).
```

Design targets **desktop ≥1280px only**; there is no responsive/mobile layout. Verified at 1280/1440/1920. `output/playwright/demo.mp4` is a Playwright recording — Playwright is the tool used for any screenshot/recording automation.

## Architecture: the one thing to understand

Five plain `<script>` tags load in a fixed order (see end of `index.html`):

```
data.js → render.js → filter.js → modal.js → main.js
```

There are **no ES modules**. Code is organized as **IIFE singletons exposed on the global scope**, and the three behavior modules (`Render`, `Filter`, `Modal`) are **mutually coupled through those globals**. This circular-ish dependency is intentional and works only because of the load order above — do not refactor toward imports without rewriting the wiring.

The control flow:

- **`data.js`** attaches everything to `window.*`: `STORES` (array), `WARNINGS`, `TOP_REASONS` (rank→reason map), `CATEGORY_MAP` (category key→{name,emoji,desc}), `ALL_TASTES` (chip list).
- **`Render`** owns all `innerHTML` rendering. Its click handlers call back into `Filter.setCategory` / `Filter.toggleTaste` and `Modal.open`.
- **`Filter`** holds the UI state (`category`, `tastes[]`, `search`) and on every change re-renders category tabs + taste bar (to reflect active chips) **and** `Render.renderStores(filtered)`.
- **`Modal`** is opened by store/TOP5 card clicks via `Modal.open(id)`; looks up the store in `window.STORES` by `id`.
- **`main.js`** is the entry point: calls the initial `Render.*` + `Filter.apply()`, wires the search box (180ms debounce), the IntersectionObserver nav scroll-spy, and the guestbook form + `localStorage`.

**Convention to match:** all dynamic UI is built with template-literal strings piped into `innerHTML` (e.g. `wrap.innerHTML = stores.map(s => \`...\`).join('')`), never via `createElement`/a virtual DOM. When adding views, follow this pattern.

### Filter semantics (non-obvious)

- **Category**: single-select. `all` shows everything.
- **Tastes**: **multi-select with AND logic** — a store must have *every* selected taste in its `tags`. (`state.tastes.every(t => s.tags.includes(t))`.)
- **Search**: matches against name, intro, signature dish name+desc, and tags (case-insensitive).

### Store data shape (`window.STORES`)

Each store object is the single source of truth driving cards, modal, and filters. Key fields:

- `id` (unique, used by `Modal.open` and `data-id` attributes), `name`, `category` (`canteen`|`offcampus`|`halal`), `price`, `rating`, `intro`
- `coverEmoji` + **`coverTone`** — `coverTone` is one of `red`/`gold`/`jade`/`coffee`/`plum`, consumed as `data-tone="..."` on `.store-card__cover` and `.modal__hero` in `css/components.css` to pick a gradient. Adding a new tone requires both a `data.js` value and a CSS `[data-tone]` rule.
- `tags[]` — must draw from `ALL_TASTES`; these power the taste chips.
- `signature[]` (dishes with `emoji`/`name`/`desc`), `reviews[]` (`user`/`grade`/`content`/`date`), `route` (`walk`/`bike`, each `{time, steps[]}`)
- `isTop` + `topRank` (1–5) gate TOP5 inclusion; the displayed reason comes from `TOP_REASONS[topRank]`, **not** from the store object. Keep these in sync.

## CSS architecture

Four stylesheets with distinct, non-overlapping jobs — match the file to the change:

- `variables.css` — **design tokens only** (CSS custom properties under `:root`): the warm caramel-orange palette, font stacks, type scale, spacing, radii, shadows, easings. Theme = "paper editorial". Reuse tokens (`var(--c-primary)`, `var(--s-5)`, etc.) — don't hardcode values.
- `reset.css` — reset + the paper grain texture overlay.
- `layout.css` — nav, hero, section scaffolding, footer.
- `components.css` — cards, tabs, modal, badges, chips, guestbook, **and** the `data-tone` gradient rules.

## Security note

`escapeHtml()` is applied **only** in `main.js` for the localStorage guestbook (untrusted user input). The `Render`/`Modal` template literals do **not** escape, because they render the trusted inlined `data.js`. If you ever wire user content into `Render`/`Modal`, you must escape it there too.

## Deploy target

GitHub Pages from the repo root. The localStorage guestbook key is `qinghe-food-msgs-v1` (per-user, local-only — reviews are not shared across browsers/devices).
