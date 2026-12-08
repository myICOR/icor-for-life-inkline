# The INKLINE plugin kit

INKLINER's components for the ICOR for Life plugins: one way to draw a button, a key, a chip, a segmented control, a field, a row, a card, an action bar, an empty state, a skeleton, a meter and a section head. The theme draws them already (`src/68-kit.css` is part of `theme.css`); `ik-kit.css` here is the same file for a plugin to bundle, so the plugin looks right under any theme. Every value reads an INKLINER token (`--ik-*`) and falls back to Obsidian's own variable.

## Use it in a plugin

1. Copy `kit/ik-kit.css` into the plugin at build time, before the plugin's own styles (the plugin's `styles.css` starts with it). Do not edit the copy: change `src/68-kit.css` here, run `npm run build`, and copy again.
2. Put `data-ink-plugin` on the view's root element. The theme then leaves that view's buttons and fields to the kit.
3. Write the markup below, and delete the plugin's own copy of each component as it moves over.

## The rules a plugin keeps

- One `.ik-btn--marker` per view: the one thing to do. Nothing else is orange.
- Selected is `.is-sel`, `aria-pressed="true"`, `aria-selected="true"` or `aria-current`: a fill, never a border, never inverted, never orange.
- Sizes come from the scale: `--ik-t-meta` 12, `--ik-t-ui` 13.5, `--ik-t-read` 15, `--ik-t-title` 22. No display type inside a view except `.ik-title`.
- Colour comes from tokens, never a hex. A stage's light goes on a stage thing only, through `--place`.
- No mono for labels; counts, times and dates take tabular figures (`.ik-num`, `.ik-meta`).
- Show the key on every primary action (`.ik-key`).
- **Key hints stay quiet** (feedback, 4 Dec 2026: "too much in your face for just keyboard shortcuts"; INKLINER x Raycast). Hints sit in one quiet place: a thin footer (28 px, one hairline above) or the bottom of the element they belong to, at most three, the most used first; the rest is in the command palette. Never a row of big keys across a header, never one cap per row except the focused row's. A hint cap is small and muted: 16 px, radius 5, 11 px, the faint ink (`--ik-text-3`) on no fill with a 1 px ring (`--ik-border`), its word 11 px in the same ink. Too narrow, the last hints drop and the first stays. A primary button keeps its one `.ik-key` inside it: that is not a hint row. A hint shows a key the plugin already handles and never claims one of Obsidian's. The ICOR kit draws it (`keyHints`, `.ik-hints`, `.ik-key--quiet`, ICOR kit 1.3.0); the theme draws Obsidian's own suggester foot (`.prompt-instructions`) the same way. A foot's hints start from the left (INKLINERL mockups, 4 Dec 2026; theme 2.4.0); the kit's `.ik-hints` follows when the plugins re-sync INKLINERL.

## The components

| Class | What it draws | Markup |
| --- | --- | --- |
| `.ik-btn` (`--sm`, `--ghost`, `--solid`, `--marker`) | 34 px button, radius 10 (28 / 8 small); the marker rests on its deeper orange | `<button class="ik-btn ik-btn--marker">Save <span class="ik-key">↵</span></button>` |
| `.ik-icon-btn` | 30 px icon button, radius 8, 16 px icon on a 1.5 line | `<button class="ik-icon-btn" aria-label="More">svg</button>` |
| `.ik-key`, `.ik-keys` | a 20 px lit key | `<span class="ik-keys"><span class="ik-key">⌘</span><span class="ik-key">K</span></span>` |
| `.ik-chip` (`--place`, `--good`, `--bad`), `.ik-dot` | 22 px chip, radius 6 | `<span class="ik-chip ik-chip--place" style="--place: var(--ik-glow-control)">Control</span>` |
| `.ik-seg` | segmented control; the chosen one is lifted | `<div class="ik-seg"><button aria-pressed="true">Week</button><button>Day</button></div>` |
| `.ik-field`, `.ik-textarea` | 36 px well, radius 10; focus is a neutral edge | `<label class="ik-field">svg<input placeholder="Search"><span class="ik-key">/</span></label>` |
| `.ik-row` (`--tall`, `--dense`, `.is-sel`) | 40 px row (56 tall, 32 dense): icon, title, second line, accessories | `<div class="ik-row is-clickable"><span class="ik-row__icon">svg</span><span class="ik-row__main"><span class="ik-row__title">Name</span><span class="ik-row__sub">Folder</span></span><span class="ik-row__end">12</span></div>` |
| `.ik-card`, `.ik-panel`, `.ik-float` | card radius 14 with a lit edge; panel radius 18 with depth; a floating thing | `<div class="ik-card">…</div>` |
| `.ik-section-head` | 13 px, 600, sentence case; a count on the right | `<h3 class="ik-section-head"><span>Today</span><span>4</span></h3>` |
| `.ik-title`, `.ik-meta`, `.ik-num` | the 22 px page name; a 12 px meta line; tabular figures | `<h2 class="ik-title">Planner</h2><div class="ik-meta">3 due today</div>` |
| `.ik-actionbar` | 44 px foot bar: status left, the main action and its key right | `<div class="ik-actionbar"><span>Saved</span><span class="ik-actionbar__end"><button class="ik-btn ik-btn--marker">Done <span class="ik-key">↵</span></button></span></div>` |
| `.ik-empty` | one line, one dim line, one action | `<div class="ik-empty"><div class="ik-empty__icon">svg</div><div class="ik-empty__title">Nothing yet</div><div>Write your first entry.</div><button class="ik-btn">New entry</button></div>` |
| `.ik-skel` (`--row`, `--line`, `--card`) | a skeleton in the shape of what loads | `<div class="ik-skel ik-skel--row"></div>` |
| `.ik-meter` | 4 px progress in the place's light | `<div class="ik-meter" style="--place: var(--ik-glow-input); --v: 60%"><i></i></div>` |

## The tokens it reads

The theme defines all of them in both rooms (`src/10-theme.css`, `src/15-inkliner.css`); `test/kit.test.mjs` fails if the kit reads one the theme does not define, reads one without a fallback, uses a hex, sets a size off the scale, or puts the marker anywhere but the marker button and the keyboard ring.

Surfaces `--ik-bg`, `--ik-surface`, `--ik-surface-2`, `--ik-surface-3`, `--ik-float-bg`; fills `--ik-fill`, `--ik-fill-2`; lines `--ik-border`, `--ik-border-2`; light `--ik-edge`, `--ik-depth`, `--ik-float`; inks `--ik-text`, `--ik-text-2`, `--ik-text-3`, `--ik-solid`, `--ik-on-solid`, `--ik-on-marker`, `--ik-good`, `--ik-bad`; the marker `--ik-marker`, `--ik-marker-deep`; places `--ik-glow-input`, `-control`, `-output`, `-refine`, `-teams`, `-gold`, `-aynic` and `--ik-place-*` for small text; type `--ik-font-body`, `--ik-font-display`, `--ik-t-meta`, `--ik-t-ui`, `--ik-t-read`, `--ik-t-title`, `--ik-t-section`; shape `--ik-r-key`, `-chip`, `-row`, `-btn`, `-card`, `-window`, `-panel`; rows `--ik-row`, `--ik-row-tall`, `--ik-bar`; motion `--ik-quick`.
