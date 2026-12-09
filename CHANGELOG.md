# Changelog

All notable changes to ICOR for Life - INKLINE.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions follow [Semantic Versioning](https://semver.org/).

Releases before 1.6.1 are described by their tags and release notes on
GitHub; this file starts with 1.6.1.



## [3.0.3] - 2026-12-09

- **Coloured canvas groups keep their label readable.** A group's label takes dark ink on a light colour (yellow, orange, pink, blue) and light paper on a dark one (purple, grey), worked out from the colour itself. A yellow group showed white words on yellow before.
## [3.0.2] - 2026-12-09

- **Coloured canvas cards are tinted edge to edge.** A card's content took the embed margin of transclusions (1em above and below), so a coloured card showed two dark bands inside its border. Canvas cards now have no embed margin, padding or thread.

## [3.0.1] - 2026-12-08

### Clean for the community directory's review (8 Dec 2026)

- **Requires Obsidian 1.11.4 or newer** (was 1.5.8), the version the ICOR for Life suite's core plugins need. On an older Obsidian, 3.0.0 stays installed.
- **theme.css is about a fifth smaller** (558 KB, was 690 KB): the built file carries no comments. The commented source stays in `src/`; the shipped file keeps the Style Settings block and the font notices.
- **Underlines without the flagged properties**: links, notice buttons, ICOR Objects' date chips and a Bases name on hover set their underline as one `text-decoration` value, the same colour, style and thickness as before. A strikethrough and an underline in the text's own colour drop the extra colour.
- **Hidden labels by opacity**: the Bases toolbar's menu words and the kit's icon-only segments stay for screen readers in a 1 px see-through box, as in the ICOR kit 1.15.0, in place of `clip-path`.
- **Notice buttons** keep their 8 px between and 4 px between rows through `gap`; the AI expansion label leaves its indent to Obsidian.
- Issues are open on this repository: README and CONTRIBUTING say so.
- Nothing in your notes or settings changes, and nothing looks different.

## [3.0.0] - 2026-12-08

### The ICOR for Life 3.0 launch version (8 Dec 2026)

- **ICOR for Life - INKLINE 3.0.0 is the launch version of ICOR for Life 3.0**: the INKLINERL design for the whole suite, the plugins' INKLINERL layer, inline objects in every note and the Context sidebar, as 2.10.1 has them. It carries the suite's version, 3.0.
- Nothing in your notes or settings changes; the theme only changes the look.

## [2.10.1] - 2026-12-05

### Flow qualification fixes (5 Dec 2026)

- **Paper text-3 reads on a selected row**: `#5e5a52` (was `#635f57`). The date beside Today in the navigation, on its selected fill, was 4.4:1 in light mode; it is 4.7:1 now, 6.2:1 on the page, and still a step lighter than text-2 (X1-02).
- **The daily note's week strip never wraps mid-week** (X2): the seven days keep one line. Where the days and the arrows do not fit side by side, the arrows and Today move under the days as one group, and in a phone-narrow column the days show their numbers only (each day still says its whole date to a screen reader). Nothing is hidden or scrolled away. The strip is ICOR Objects'; this only overrides its layout.

## [2.10.0] - 2026-12-05

### The final INKLINERL pass (5 Dec 2026)

- **The AI Expansion card no longer breaks** around a table, a callout or an embed inside it in Live Preview: those blocks get the card's sides, ring and fill (an embed keeps its own frame inside the card).
- **Property rows have room**: 4 px between the facts' rows, in reading view too (they touched).
- **Callouts and embeds do not float**: no outer shadow on them in the text (rule 18); a callout keeps 12 px inside and 8 px between its title and its words.
- **Contrast**: paper text-2 `#57534a` and text-3 `#635f57` (they fell under 4.5:1 on a row's fill), ink text-3 `#949084`.

## [2.9.0] - 2026-12-05

### The AI Expansion card: what the AI added stands apart (ICOR-78)

Feedback (5 Dec 2026): "I want the AI Expansion INKLINERL designed like a Card, so it stands out as a separate content vs my personal content." The design: `design - AI Expansion card.md` (ICOR-59's workbench). New file `src/93-aix.css`; ICOR Journal 1.13.0 and ICOR Objects 1.19.0 put the classes on. Only tokens; no marker; the file stays plain Markdown.

- **One flat card** for a journal entry's `## AI Expansion` section, from its heading to the line before the next `#` or `##` heading (or the end): a 1 px ring in `--ik-border-2`, the surface fill, the 12 px corner (`--ik-r-md`), 16 px inside, 24 px above and 16 px under it. No shadow: it does not float.
- **The label** replaces the heading: the AI glyph (INKLINE's `sparkle`, 13 px, in `--aix-glyph`: the Refine place light on ink, the paper Refine glyph on paper; the glyph only, never the ring, fill or words) and "AI expansion" in 12 px, 500, text-2. With the cursor on the heading line it shows raw (`## ` in text-3) in 12 px monospace on the same 16 px row, so nothing jumps. The cursor in the AI's text deepens the ring to text-3.
- **`## Original Text` is not drawn**: the person's words come first, unmarked. In Live Preview it is a quiet raw line only while the cursor is on it.
- **Live Preview on lines**: CodeMirror measures its lines, so the ring and fill are each line's `::before` and the space around the card is padding; the 17 px sides beat Obsidian's `margin-left: 0 !important`, so a list line keeps its own indent.
- **Reading view** on the section's blocks, and a **`:has()` fallback** with ICOR Journal off: the heading and the blocks after it up to the next `#` or `##`, the label from the heading itself; Original Text hidden only when the entry has the card. Reading view shows no "Add property".
- **The folded row** of an inline journal object in a daily note (`ik-aix--fold`): 40 px, the label, the first words in 13.5 px text-2 with an ellipsis, a 24 px fold button in text-3; 44 px under a coarse pointer. Open inside an object's body (`ik-aix--in`): 8 px above and under.
- **The Journal view's line** (`icj-card__aix`): 20 px, the glyph, "AI expansion" in 500, the first words cut with an ellipsis. No card in a card.
- The class contract: `ik-aix`, `ik-aix--first`, `ik-aix--last`, `ik-aix--blank`, `ik-aix--in`, `ik-aix--fold`, `ik-aix__label`, `ik-aix__ex`, `ik-aix__tg`, `ik-aix-hide`, `ik-aix-orig`, `ik-aix-gap`, `is-edit`, `--aix-glyph`. Without the theme the classes do nothing but each plugin's plain fallback.

## [2.8.0] - 2026-12-05

### Instant creation: a new note opens at once, no dialog first (ICOR-77)

Feedback (5 Dec 2026): "creating new notes or journal entries and probably also other content should never show an upfront panel like those. it blocks quick capture start. it should instantly open an empty note and in the sidebar and below title the properties to fill in if needed". The design: `design - Instant creation.md` (ICOR-59's workbench). The plugins make the note and put the cursor in its title (ICOR kit 1.9.0, `fresh.ts`); the theme dresses what they draw (`src/92-instant.css`), and each plugin bundles a plain fallback.

- **The temporary title** ("Untitled note") is text-2 on a 14 % text-colour selection, so the first key replaces it.
- **The fresh note's key hints**: one quiet line at the foot of the text column, "↵ start writing · ⇥ properties · esc discard", only while nothing is written.
- **A closed list on a fresh note** (note type, journal kind, project status) reads as quiet words in one row, the chosen one on `--ik-fill-2`.
- **An empty field** reads as an invitation in text-2 ("+ Add a project").
- **The nudge row** ("Connect it to a project, Key Element or topic"): a 13 px link glyph in text-3, 12 px words in text-2, a hover fill on its own width, no colour, no box.
- 44 px targets under a coarse pointer. Only tokens; no marker on a fresh note.

## [2.7.0] - 2026-12-05

### Calm notes: the person's words carry the page (ICOR-75)

5 Dec 2026: "it looks very cluttered right now and maybe if you give it the INKLINERL treatment too, it can be calmed down?" New file `src/91-calm.css`, the theme's part of the design `design - Calm notes.md`; ICOR Objects 1.17.0 (inline objects, the link look, days in words, the mentions block) and ICOR Journal 1.11.0 (the day head) do theirs. Only tokens; no marker on a note.

### Changed
- **One title size for every note**: Obsidian's inline title 22 px, 600, a 28 px line (was 28 px), 16 px over the properties. A daily note's "Friday, 4 December 2026" is the same size.
- **The body on a 26 px rhythm** (1.7333 of the note's font size; 15 px gives 26), H2 17 px 600 on a 24 px line, 24 px above and 8 px below in reading view; bullet markers in text-3.
- **Checkboxes**: open is a 16 px square ring in text-3 with a 4 px corner; done is a green check (`--ik-state-done`) with the words in text-2 and no strike-through. Done is green and only done is green.
- **The properties block reads like a note's facts, not a form**: no "Properties" heading, no row borders, no box (the Gradient look's card too); 28 px rows, the label in 12 px text-2 in a 112 px column, the value 13.5 px, a faint wash on hover. Empty fields fold away until the block has the focus (ICOR Objects marks them `ico-prop-empty`; an empty text or list is caught here too), leaving one "Add property" row in text-2. ICOR Interface's "On top, folded" option keeps its one header row; without it the block is always open (the heading that folded it is gone).
- **Obsidian's own linked mentions** (when Objects' block is off): 40 px under the note behind one rule, the head 13.5 px.
- **The editor's foot is 32 px** instead of 100 on a note without mentions.
- **A day that has no note yet** keeps the text colour (its dashed underline says it).
- **A task's indented note** reads in text-2; a link's `[[ ]]` while it is edited is text-3; tags in the properties are words on the faint fill, no border.

### Added
- **Glyph colours per stage, one table**: `--ik-glyph-input`, `-control`, `-output`, `-refine`, `-teams`: the place light in Ink, a deeper value on Paper (#3D5BE0, #1B8A50, #B832BA, #A9620A, #6A45D6, each 4:1 to 5.5:1 on paper), used only for type glyphs.

## [2.6.0] - 2026-12-05

### One segmented control, the work states for every view, common tokens (ICOR-70)

- **The plugin kit 2.2.0: the INKLINERL segmented control.** `.ik-seg` is a hairline track with the chosen segment a flat soft fill (`--ik-fill-2`), no raised shadow (rule 18), 32 px under a mouse and 44 px on touch; `.ik-seg__icon`, `__label`, `__count`, icon-only segments (`.ik-seg--icons`, `.ik-seg__opt--icon`), `--sm` (28 px), `--fill` and `--scroll`. Older markup (aria-pressed, .is-sel, aria-current) draws the same. The ICOR kit 1.8.0's `segmentedControl()` draws the markup in every plugin.
- **The work states for every view**: `--ik-state-*` (captured, open, started, done, done-text, logged, paused, dropped, overdue-text), `--ik-positive`, `--ik-positive-text` and `--ik-caution-text` are room tokens now (they lived only in the Bases layer); `.ik-status--*` colours each glyph from them.
- **Common tokens**: spacing on Obsidian's 4 px scale (`--size-*`), type on the `--ik-t-*` scale, radii on the `--ik-r-*` steps and 44 px touch sizes (`--ik-touch`), each with its old value as the fallback. Nothing moves on screen.

## [2.5.0] - 2026-12-05

Bases in the INKLINERL look (ICOR-69, from the research "INKLINERL for Bases"; 5 Dec 2026: Bases are in the main navigation now, so they read like the rest of the app). New file `src/87-bases.css`, on Obsidian 1.15's own Bases variables first and its class names only where no variable exists. No new colour, no marker; done is the one state with a colour (`--ik-state-done`, the INKLINE green). The values (a status as glyph and word, dates in words, names without a type suffix, "13 goals · 2 overdue") are ICOR Objects' part, not this file's.

### Changed
- **Rows are 32 px, 44 px on touch**, set only through `--bases-table-row-height`, the number Obsidian's scroller reads to place every row, so scrolling, keys and taps stay right. No height is ever set on a row or cell. An open base takes the new height the next time it draws (reopen it, or switch views).
- **One hairline per row, no grid.** No column lines; app.css's line above every row (which stacked into a bright double over the head, above each group and under the last row) is gone. One line under the head.
- **Quiet heads**: 12 px in text-3, no type icons; the sort arrow small.
- **The toolbar sits on the header height** (rule 20) with its menus as icons, their words kept for screen readers (clipped, not removed: Obsidian gives the buttons no other name). The views menu, the count (a quiet line without its icon) and New (in a ring, with its word) keep theirs. The items no longer overlap by 2 px.
- **Names and chip words are in the text colour**; only the type's icon carries its colour (5 Dec 2026: "the icon with color is enough and the titles don't need to have the same color"), in tables, cards and lists. Names are never underlined (only on hover or keyboard focus, faintly) and a long name ends in an ellipsis instead of being cut mid-letter. Names, the head and the group words line up 20 px in.
- **Chips are 22 px with 8 px sides, filled**, one step fuller on a hovered row, so a hover never hides them; a short name ("Health") is no longer cut by a pixel.
- **A date's link and calendar icons show only on a hovered or focused row** with a mouse (on touch they stay). A ticked checkbox is the done green.
- **Group heads**: the value without "Status:", in a faint band, 36 px (44 on touch) and 8 px above their rows; Obsidian measures a table's group head before it places the rows, so this is safe.
- **Cards are flat**: a ring, no shadow (rule 18; the gradient look's glass and depth on cards are gone), 16 px inside, the property's name quiet over its value, the title in the text colour. A cards group head keeps 8 px clear above and below.
- **The list view** has dense rows without bullets (a numbered list keeps its number, inside the row), filled on hover, the name in the text colour and the rest after a quiet dot.
- **The sticky head and summary row stay opaque** (the pane's ground), so rows scrolling under them never show through. Cards line up with the table, 20 px from the pane.

### Tests
- `test/bases.test.mjs` renders all of this on Obsidian's own DOM behind every app.css on the machine, in both rooms and on touch.
- **The tests run only Chrome for Testing** (Playwright's or Puppeteer's download, or `CHROME_BIN`), never `/Applications/Google Chrome.app`: a headless run of the real Chrome shares its process and can block the person's own (5 Dec 2026). With none installed they stop and say so.

## [2.4.2] - 2026-12-05

### Fixed
- **The ribbon switch works on Obsidian 1.12**, which calls the left ribbon `mod-primary` (it was `mod-left`); the rule names both.

## [2.4.1] - 2026-12-05

Notes and their mentions, closer (ICOR-63, the INKLINERL audit of notes and backlinks; 5 Dec 2026). New file `src/89-notes.css`. CSS on Obsidian's own classes only: ICOR Objects styles its own mentions block itself. No new colour, and none of it uses the marker.

### Changed
- **The mentions start 32 px under the last line.** Obsidian pads the editor 100 px at its foot and, on a short note, grows the editor to fill the window, so Linked mentions began 140 to 340 px down (half the window on an empty person). With the mentions in the document the note ends where its words end and the mentions follow 32 px later; without them, Obsidian's padding stays. Reading view the same.
- **One divider above the mentions.** The note's mentions drew two hairlines 14 px apart (their own rule and the rule under the hidden button row).
- **Unlinked mentions is one quiet line until asked**: "Look for unlinked mentions" with a glass, in text-2. Opened, it is the section it was. When nothing links to the note, its own block keeps only that line: no "Linked mentions 0" over "No backlinks found." (the side pane keeps its head with 0, without the empty sentence).
- **Mention rows have room**: "Linked mentions" in the section size with its count in text-2; 8 px under the head, between a note's row and its sentences and between two sentences, 12 px between two notes. A note's own count ("1") shows on hover only. The name in a sentence is in the text colour, the sentence around it in text-2.
- **Date chips** (ICOR Objects' days in a note) read in the text colour with a hairline under them, dashed when the day has no note yet; the line is a text decoration, so a chip no longer makes its line taller (27.9 px in a 26.9 px line).
- **The type chip above the title** ("Source", "Person") has 12 px under it instead of 4 (5 Dec: too tight).
- **Inline code has room**: 6 px each side and the 6 px corner (was 2 by 4 px with an 8 px corner), and a code chip that breaks over two lines keeps its padding on both pieces.
- **Icons sit on the first line** (INKLINERL rule 17): a note name that wraps in the backlinks pane, and a menu item that wraps, keep their icon on the first line instead of the middle of the block; a one-line row stays 32 px (44 px on touch).
- **One header height across the window** (5 Dec: "pixel perfect with sidebar headers"). The note's view header is Obsidian's `--header-height` (its column squeezed it to 38.6 px), and a sidebar pane's header row (backlinks, outline, bookmarks) is at least that tall with its buttons in the middle (it was 41 px), so the hairlines under the tab strips and under the headers run as two straight lines across the left sidebar, the note and the right sidebar (measured: every one at 40 and 80 px, both rooms). A shown search field grows the pane's header below that line.
- **The note title has 22 px under it** (0.8em; it was 1.4em, 39 px, over the first line).
- **The plugin kit's `.ik-panel` is flat** (INKLINERL rule 18: a soft shadow only on what floats): the lit top edge and one ring instead of the depth shadow.
- A note with nothing linking to it shows no divider over its one "Look for unlinked mentions" line; a key on the right of a menu item sits on its first line.
- Tests start Chrome with `--use-mock-keychain --password-store=basic`, so a run never asks for the keychain.

### Added
- `test/notes.test.mjs` measures the above in both rooms, alone and behind Obsidian's app.css; it fails on 2.4.0.

## [2.4.0] - 2026-12-04

INKLINERL: the dense app layer, learned from Linear (4 Dec 2026, after the mockups: "update all the plugins and theme ... with this final design"; ICOR-59; inkline-design DESIGN.md §51). New file `src/88-inklinerl.css`. No new colour, and none of it uses the marker.

### Added
- Tokens `--ik-row-dense` (32 px), `--ik-nav-h` (30 px), `--ik-r-xs` (6 px), `--ik-r-md` (12 px), `--ik-touch` (44 px) and `--ik-float-sm`, the small float for menus, suggesters and notices (paper at half strength). The command bar and dialogs keep `--ik-float`.
- `test/inklinerl.test.mjs` measures every surface below in both rooms, alone and behind Obsidian's app.css; it fails on 2.3.8.

### Changed
- **Menus and submenus are tools, not cards.** A 4 px inset, the 12 px corner and the small float; 32 px items with a 16 px icon in text-2, the label in the text colour, the selected item a fill; the submenu's chevron small and faint at the end of the row; a group rule with 4 px of air. Delete stays last, with its icon, in the text colour: red is for something that broke. A `<kbd>` a plugin puts in a menu item is drawn as a bare key on the right (ICOR for Life - Interface adds the keys). 44 px items on touch.
- **The command palette and quick switcher.** A 52 px search line with the glass in text-3; 32 px rows (the palette's rows were 56 px); the plugin a command comes from is meta after its name ("New object  ICOR Objects") instead of "ICOR Objects: New object"; keys in a row are bare; an alias row is one line, its file as meta that gives way first. The foot keeps 2.3.8's quiet hints, now from the left as in the mockups (`kit/README.md` says so). Groups (Recent, Commands, Notes) and type glyphs need code and come with ICOR for Life - Interface. 44 px rows on touch.
- **Notices are quiet toasts.** Bottom right above the status bar, at most 360 px, on the raised surface with the small float, one line; an action (Undo) in the text colour, underlined, never orange. On a phone the toast sits above the bottom bar, clear of the view header's buttons (app.css put it at the top, over them); CSS only.
- **Linked mentions are rows.** "Linked mentions" is a plain section head with its count; each source note a 32 px row with its name in the text colour; each mention the sentence under it in text-2, aligned with the name, with no box (1.13.0 drew a bordered card per mention). Same in the side pane.
- **Checkboxes are 16 px**, on touch too, with a 44 px tap area around the box on touch (a `::before` that takes no space, so nothing moves). A ticked task is a soft fill with the tick in text-2 and the words in text-3, struck through, not a solid paper square.
- **The tab strip shows a note's icon and its name**; app.css hid a note's icon in the main strip.
- Editor suggesters (links, tags) float on the small float with 32 px rows.
- The last linked mention clears the status bar that floats over the note's foot.
- Floating things open on QUICK (a 2 px rise and fade, no overshoot); none with reduced motion.

## [2.3.8] - 2026-12-04

### Changed
- Quiet key hints (ICOR-33). Obsidian's suggester foot (the command palette, quick switcher and every picker's "↑↓ choose · ↵ open · esc close") is a thin 28 px bar, right-aligned, with small muted caps: 16 px, no fill, a 1 px ring, 11 px in the faint ink. It now matches the ICOR plugins' own hint footers (ICOR kit 1.3.0). The rule for key hints is in `kit/README.md`.

## [2.3.7] - 2026-12-03

- The active tab stays in its place in the scrolling tab strip. 2.3.6 held it sticky at the edge of the strip when it
  lay past it, where it sat on top of the tab beside it (checked in the app with many tabs). ICOR for Life - Interface
  scrolls the active tab into view; without it, Obsidian's own behaviour applies.
- `test/tabs.test.mjs` asserts the active tab is not sticky, absolute or fixed, and that no tab overlaps another; it
  fails on 2.3.6.

## [2.3.6] - 2026-12-03

The tab strip is calm, the INKLINER way (3 Dec 2026: "fix tab design using INKLINER Raycast design").

- Every tab is a 30 px row with the 8 px row corner, centred in the 40 px strip. Inactive tabs are plain text in the
  dim ink with a soft wash on hover; the vertical bar app.css draws between tabs is gone, and so are the capsule curves.
- The active tab is lifted by a quiet opaque fill, its text at 100%: no ring (2.0.0's lit edge plus a 1 px border made
  it a pill taller than the strip), no marker.
- A tab keeps 120 px, so a title keeps about 7 to 10 characters. Obsidian lets a tab in the main area shrink to 0 and
  clips the strip, so fifteen tabs read "P.."; the strip now scrolls sideways instead (trackpad or wheel, no
  scrollbar), and the active tab stays in view, held at the edge it would leave by (undone in 2.3.7). A title that does not fit fades
  out over its last 18 px instead of ending in "…".
- The X is a 20 px key with a 14 px glyph in the faint ink, on the active tab and under the pointer only. A pinned
  tab's pin is faint; app.css painted it in the accent colour, which this theme sets to the marker.
- Tab icons are 14 px in the faint ink, on the active tab too; an icon a plugin colours keeps its colour.
- "+" and the tab list are quiet 28 px icon buttons. A tab and its buttons take the kit focus ring from the keyboard.
- Stacked tabs keep Obsidian's spines with the same quiet colours and no ring on the active one. Sidebar tab strips are
  unchanged.
- `test/tabs.test.mjs` measures the strip in both rooms and both looks, alone and behind Obsidian's app.css: the lift
  without a ring, plain inactive tabs without bars, the small faint X and icon, the faint pin, the fade, the buttons,
  the stacked spines, every tab inside the strip at one height, 118 px or more with the strip scrolling, and the active
  tab in view when it lies past the edge. It fails on 2.3.5.

## [2.3.5] - 2026-12-03

The properties block is a plain section, folded to one quiet row (3 Dec 2026, on a hover preview card in Focus:
"preview cards, the properties collapse is broken UI").

- The header row has its chevron inside it, before the word "Properties": the 14 px fold chevron in the faint ink,
  always shown, pointing right folded and turning 90 degrees open in 160 ms. Obsidian's app.css hung it 22 px to the
  left of the header (`position: absolute`), so in a card it sat over the card's edge. The row takes the 8 px row corner
  and the quiet hover wash; the keyboard gets the kit focus ring, and app.css's box and 2 px ring on the header's
  `::before` are gone.
- Folded, the block is that one row in both looks: no box, no pill, no line under it. In the Gradient look it was a
  glass box with the 18 px glass corner and 2 px of padding, which made a capsule. The count follows the word quietly,
  "Properties · 9", where ICOR for Life - Interface writes it (`data-icor-count`, its folding option): the theme moves
  the plugin's own count next to the word, so it is drawn once.
- Open in a note, the Gradient look keeps the glass card with a card's 14 px corner (was 18) and room for the chevron
  inside. The flat look stays a transparent block with a hairline under the rows.
- Inside a hover preview, a popover, an embed or a canvas card, the block has no box at all in either look: the plain
  rows and the hairline, no glass, no shadow, never a card in a card.
- `test/properties.test.mjs` measures the block in both rooms and both looks, in a note (reading and editing view), an
  embed and a hover preview, alone and behind Obsidian's app.css: no pill or box folded, the chevron in the flow inside
  the row before the word, 14 px and turning, the 8 px header corner, the count after the word, and no glass, shadow or
  corner inside a card. It fails on 2.3.4.

## [2.3.4] - 2026-12-03

Pills are chips, one line each (3 Dec 2026: "the badges shouldn't look like this with two lines").

- A pill in Properties and in a base cell (a link, a list item, a tag) has a chip's 6 px corner instead of a fully
  rounded capsule, is 22 px tall, and is always one line. A name too long for its row ends in "…"; ICOR Objects puts
  the whole name in a tooltip. Several pills wrap as whole chips to the next line, never inside one. Obsidian's app.css
  gives a pill's label `word-break: break-word` and no `nowrap`, which is what broke a long name onto two lines (38 px).
  The remove button that shows on hover ends in the same 6 px corner.
- A picker row's badge and Obsidian's flairs never wrap.
- Tags in a note and in the Tags pane keep their rounded look.
- `test/pills.test.mjs` measures the pills in both rooms, alone and behind Obsidian's app.css: a 6 px corner, 20 to
  24 px tall, one line, "…" on a long name inside its row, whole chips on the next line. It fails on 2.3.3.

## [2.3.3] - 2026-12-02

Run-3 design review, round 2.

- Tooltips sit on the float surface, one step above the panel in each room (the ground of menus and notices), with one
  1 px hairline and their text at 100%. They were the room's solid, inverted: a white pill on ink, a black one on paper.
- A tooltip keeps 8 px from its control on every side. Obsidian places it from the box it measures on the first frame,
  and the entrance scaled that frame to 94%, so a tooltip to the left of its control ran back onto it (measured 0.2 px
  from it). The entrance is opacity and a short travel now, no scale. Above a control it kept 13 px (5 px for an arrow
  the theme hides); it keeps 8 like the other sides. A tooltip Obsidian pulls back inside the window (a control at the
  bottom edge, such as the status bar or a list's last row) can still cover its control: that clamp is Obsidian's, and
  only the control's owner can avoid it with `data-tooltip-position="top"`.
- A selected or focused canvas card, and the canvas selection box, are one hairline at 70% grey. Obsidian drew them in
  its accent colour, which this theme sets to the marker, with a 2 px ring. Cards the member coloured keep their colour.
- `test/calm.test.mjs` measures the tooltip gap on all four sides the way Obsidian places it, and the canvas selection;
  the type gate checks the new tooltip ground, ink and hairline.

## [2.3.2] - 2026-12-02

- The sync icon of a vault without Obsidian Sync is grey, not red. Obsidian marks that state as an error on its "off"
  glyph, and in the run-3 vault the glyph's class is `refresh-cw-off`, not `lucide-refresh-cw-off`, so 2.3.1's
  exclusion missed it. Both spellings are excluded now; only a real sync error keeps the alert red. The calm gate
  renders both.

## [2.3.1] - 2026-12-02

Run-3 design review (INKLINER): the marker is never a ring, a fill or a frame.

- Selected text is neutral: white at 18% in the ink room, black at 12% in the paper room, in notes, inputs and pickers.
  It was the marker wash, which filled every selected word in orange. PDF text takes the paper wash.
- The file tree's top folders are calm: the stage colour stays on the edge and the icon, the label is the normal text
  colour, and the tint behind the row is capped at 6% (hover adds the ordinary row wash, not more colour).
- The right-clicked or keyboard-focused row in the file tree has a 1 px hairline at 40% text, where Obsidian drew a 2 px
  marker ring. The same for a row being renamed.
- The sync icon in the status bar is 45% grey in every state. Only Obsidian's real sync error keeps a colour, the alert
  red; "disconnected" (a vault without Sync) is no longer drawn as an error in marker red.
- One close button: the picker's clear button was a filled disc, the dialog's close a plain X. Both are a plain X at 70%
  grey now.
- Every focus ring is neutral (`--ik-focus`, the room's text at 70%): the global keyboard ring, selects, checkboxes,
  toggles, sliders, the properties heading, the banner link and the plugin kit's ring (`kit/ik-kit.css`). Obsidian's
  focus colour (`--background-modifier-border-focus`) is the 40% text hairline, so the focused row in search, tags and
  the outline is calm too, with or without ICOR for Life - Interface.
- New gate `test/calm.test.mjs`: selection, the focused row, the sync icon, both close buttons and the banner are
  measured in both rooms behind Obsidian's app.css, and no focus, selection or folded-state rule may read the marker.
- Other marker uses made neutral: the folded-list halo, a focused property's key, the strikethrough line, table cell
  selection and its drag handle, the highlighted tab text, the drag ghost and a highlighted pane's frame, Mermaid
  sequence activations, the current search match's ring, a folder being dragged onto, the drop line, checked radio
  buttons, active settings filter chips and selected cards.
- Kept in the marker, one small sign each: `==highlights==` and search-match washes (the reader's own pen), the open
  note in the graph, the one marker button of the plugin kit, the ruled-paper margin and handwriting a page opts into,
  and Mermaid nodes an author marks `:::mark`.
- The "ICOR for Life" banner is the same wordmark in both rooms. The paper artwork is now the ink artwork with the
  colours swapped (ink wordmark, marker infinity and underline), so the brand no longer changes size and weight with
  the room.

## 2.3.0 (2026-12-02)

- Note types have colours of their own (2026-12-02). A type's own folder wears its type's colour, and so does
  everything in it: `02 My Life/Goals` and `02 My Life/Projects` in the ICOR for Teams purple (#8863F3, #5B3AC0 on
  paper), `02 My Life/Habits` in Output pink "as it is tasks to do". Key Elements and Topics stay Control green.
- `03 Journal` is Input blue, in the file tree and its Journal button in the ribbon: "Inside the courses, I thought it's
  an input concept, and therefore it would be blue." `_System/schema.json` says the same (`palette`, and a `color` per
  type); with ICOR for Life - Interface 1.2.0 the schema decides, these rules are the fallback without it.
- `--ik-place-teams`, the teams shade for small text: #BBA6FF on ink, #5B3AC0 on paper, beside the four stages'.
- The folder order of 2026-12-02 (feedback: "move inbox top, then daily notes then journal"): `00 Inbox`, `01 Daily Notes`,
  `02 Journal` (Input) and `03 My Life` (Control, with Goals, Projects and Habits in their type colours) have their
  colours, icons and labels. The earlier 3.0 names (00 Daily Notes, 01 Inbox, 02 My Life, 03 Journal) keep theirs, so a
  vault that has not moved yet looks the same.
- Calm first (INKLINER for the plugins): a top folder's colour is light, not paint. Its edge glows and the glow is gone
  halfway across the row; it was a flat tint behind the whole row. The primary button (`mod-cta`: "Add task", "Create",
  "Write about it") is a calm button, a quiet surface one step above the panel with paper text, a hairline and the lit
  top edge, no longer filled with the marker or lit by an orange glow. The marker stays for at most one small sign.
- The test harness gives every headless Chrome run its own profile, so the gates run beside an open Chrome.

## 2.2.2 (2026-12-01)

- On a phone, notices show in full again. The bottom-centre toast's centring shift also applied to Obsidian's own phone
  placement (full width, at the top), which pushed half of every notice off the left edge and cut its first words off.
- On a phone, the strip of the note that shows beside an open sidebar drawer is shaded almost solid in the drawer's own
  ground. Under the scrim alone it read as a broken screen: the note's floating buttons and a canvas's controls stood
  next to the Bots tab or a chat.


## 2.2.1 (2026-11-30)

- Comments and notes reworded; no change in behaviour.


## 2.2.0 (2026-11-30)

- The dark room is INKLINER's ink by default (feedback: "reconsider the styling/color of the surfaces"). The page is #090a0c,
  the sidebars a step up (#0d0e11), cards and wells paper mixed into ink at 3.2 / 6 / 9 % (#111113, #171819), menus and
  the command bar on #15161a. Depth comes from light on a near-black ground, not from grey boxes.
  Graphite, 1.15.0's grey, stays under Style Settings -> Dark room.


## 2.1.2 (2026-11-30)

- The kit passes the Obsidian directory's scanner. Its CSS rules (`@eslint/css`, as `eslint-plugin-obsidianmd` runs
  them) could not read `var()` inside the `font:` shorthand and rejected `user-select` and `resize`, so a plugin that
  lints its whole `styles.css` failed on the kit (found by ICOR Objects). Every font is now set with longhands and a
  generic family last; the button no longer sets `user-select`, the text area no longer sets `resize`. No visual
  change. `test/kit.test.mjs` holds the rule.


## 2.1.1 (2026-11-30)

- The kit's rings hold without the theme. A lit edge fell back to `none` inside a list of shadows (`var(--ik-edge, none), 0 0 0 1px …`), which voids the whole `box-shadow`, so under another theme a button, a card or a selected row lost its ring. The fallback is now an empty shadow, and `test/kit.test.mjs` fails on the old shape. Found by ICOR Journal's stylesheet lint.


## 2.1.0 (2026-11-30)

- The plugin kit (step 4 of the INKLINER plan). INKLINER's components for the ICOR for Life plugins, in one file: buttons
  (one marker per view, resting on its deeper orange), icon buttons, keys, chips with a place light, the segmented
  control, fields, rows with an icon, a second line and accessories, cards, panels, floats, section heads, the page
  title and meta line, the action bar, empty states, skeletons and meters. The theme draws them (`src/68-kit.css`), and
  the build writes the same file to `kit/ik-kit.css` for each plugin to bundle, so a plugin looks right under any
  theme: every value reads an INKLINER token and falls back to Obsidian's own. `kit/README.md` has the markup and the
  rules a plugin keeps. `test/kit.test.mjs` fails on a token without a fallback, a hex colour, a size off the scale,
  the marker anywhere but the marker button and the keyboard ring, or a token the theme does not define.
- The theme names its surfaces and inks the INKLINER way (`--ik-surface`, `--ik-text-2`, `--ik-solid` and the rest),
  so the kit and the plugins read one vocabulary.


## 2.0.0 (2026-11-30)

INKLINER: INKLINE refined . The interface goes quiet so the one thing that matters can
be seen. The audit behind it is in the vault's `08 Workbench/2026-11-30 INKLINER Obsidian audit/`.

- One marker. The marker (#FF5A2D) now marks the one action, the `.mod-cta` button, and nothing else. Off: the stroke
  under every note's title, the active tab's underline, the glowing bar on the active file and the bars on selected
  suggestions, settings and outline rows (all now a lifted fill), links (text with a quiet underline, so a link is
  never told by colour alone), toggles and ticked boxes (solid, with an inverted knob or tick), the caret, active icons,
  the matched letters in a picker, the tip callout, and the marker hovers on dividers, resize handles and buttons. A
  field in focus gets a strong neutral edge; the keyboard focus ring stays the marker, at 1.5 px, as INKLINE's own.
- The marker button rests on its deeper orange (#B8380F) with an inset light and a 10 px corner, and the light room's
  marker is the same #FF5A2D as the dark room's, with ink text on it.
- Type. Headlines are Inter (INKLINE's display face since 15 Nov), embedded as a 48 KB variable font; Bricolage
  Grotesque is gone. No mono in the interface: sidebar heads, the status bar, breadcrumbs, table heads, callout
  titles, properties, keys, counts and dates use the body face, in sentence case, with tabular figures. Code keeps a
  mono, the system's own. The app sizes are 12 / 13.5 / 15 / 22; a note's title is 28 px (was up to 46), h1 24, h2 20.
  Spline Sans Mono stays embedded for the plugins that still use it.
- Light, not effects. Menus, the command palette, popovers, notices and graph controls sit on a solid float with a lit
  top edge and INKLINER's float shadow; the palette's glass blur is gone. Rings replace borders, so states never shift.
- Corners by the size of the thing: rows, tabs and icon buttons 8, buttons 10, menus and cards 14, dialogs 16, keys 5.
- Keys are drawn as keys: every hotkey in the palette, settings and kbd is a small lit key in the body face.
- The command palette is a ⌘K bar: 640 px wide, a 56 px search line at 17 px, 40 px rows, keys on the right, its
  footer an action bar.
- Notices are toasts at the bottom centre, on the float ground.
- Colours. The Ink shade is INKLINER's ink: #090A0C, with surfaces stepped by light (#111113, #171819, menus #15161A).
  Graphite stays the default. In the dark room, muted text is #A9A497 (8:1). The light room's text is ink #090A0C, and
  its bright Paper shade no longer uses pure white. Obsidian's own colours (`--color-blue` … `--color-cyan`) now take
  the place lights, so a canvas, a Base or a plugin that asks for blue gets Input's blue. Selected text is a neutral
  wash, so a selected highlight still shows. Refine is #F8A73E everywhere (it was #FFB547 in the rooms and the ribbon).
- Icons draw on a 1.5 line at 16 px.


## 1.15.0 (2026-11-29)

- The ink room is a neutral graphite, not black : the dark mode's page is #191919 instead of near-black, the
  sidebars a step deeper (#141414), cards and columns a step lighter (#202020), raised surfaces #2a2a2a and dialogs and
  menus #232323, all without a tint. Measured against common dark modes, and kept on the darker side so the room stays quiet. Text, the marker and the light room are unchanged.
- A second shade per room , under Style Settings: the dark room is Graphite (the default above) or Ink, the full
  dark, neutral (page #111111, sidebar #0e0e0e, cards #1f1f1f); the light room is Cream (INKLINE's
  paper, the default) or Paper, a brighter page nearly white with white cards.


## 1.14.7 (2026-11-29)

- Tabs show the hand too . Obsidian leaves a tab header on the arrow even where its icons read `--cursor`;
  INKLINE gives it `cursor: var(--cursor)`, so 1.14.6's promise holds for tabs as well.


## 1.14.6 (2026-11-29)

- The hand on everything you can click : ribbon icons, tabs, menu items, file rows and buttons now show the
  pointing hand on hover instead of the arrow. Obsidian draws them with `cursor: var(--cursor)` and sets that to the
  arrow on a computer; INKLINE sets it to the hand, as Obsidian does on phones. Links keep `--cursor-link`.


## 1.14.5 (2026-11-29)

- The picker row : one way for every picker in the suite to show what it offers instead of a bare path. A
  thumbnail for a picture or an icon for anything else, the name without its extension, the folder in a quiet second
  line, and the kind as a small badge (PNG, PDF). Plugins write `.ink-pick` markup in their suggestions; the theme draws
  it (src/66-pick.css). First used by ICOR AI Chat's picture picker.


## 1.14.4 (2026-11-29)

### Fixed
- **Dialogs read as cards, in every dialog at once.** Obsidian draws a dialog's rows as a bare list, and the card borders this theme sets for Settings leaked into it: boxes with no padding and square corners (New bot, Rename and any plugin's dialog). A dialog's rows are now one rounded card, each row padded, hairlines between, and buttons in the dialog's button row sit under it. Settings keeps its own cards.

## 1.14.3 (2026-11-29)

- Fixed: the search line of a prompt (quick switcher, command palette, every picker) was drawn as an ink well, its
  focus ring round all four sides, and the prompt's rounded corners cut the ring off . Prompt search lines are
  out of the well rule now: a hairline under them that turns to the pen on focus.


## 1.14.2 (2026-11-29)

- Fixed, for real this time: pills in properties still lost 2px on hover and the pointer flickered at their edge .
  Obsidian sets `--pill-border-width: 0` for pills in properties with a heavier selector, which outweighed 1.14.1's
  fix; the theme now sets 1px at the same weight.


## 1.14.1 (2026-11-29)

- Fixed: pills jumped on hover . Obsidian draws a hovered pill's border at `--pill-border-width`, which it leaves
  at 0, while INKLINE's pill has 1px: each hover took 2px off the pill and the row reflowed. The pill now keeps 1px.
- Fixed: tooltips broke short labels onto two lines and spilled out of their box. Obsidian writes a fixed width and
  height on each tooltip, measured before INKLINE's padding; the label now takes its own size (up to 260px) and a
  label that wraps reads from the left.


## 1.14.0 (2026-11-29)

- Pills in properties show their remove button only on hover . It sits over the end of the
  pill, the label fading under it, so the pill keeps its width and nothing shifts; keyboard focus shows it too.


## 1.13.1 (2026-11-29)

- Fixed: the first and last backlink card lost their rounded corners . Obsidian rounds and clips the box around
  the cards; it no longer does in backlinks, and each card rounds itself.


## 1.13.0 (2026-11-29)

- Backlinks as cards (2026-11-29). In a note's own backlinks and in the side pane, each source is
  a group titled in the interface face (no longer small mono capitals), and each block that mentions the note is a card
  of its own under it: body type, a hairline edge, a 4px corner, indented beneath its source, no rule down the side. The
  match is no longer washed with the marker: the link is the mention. ICOR Objects 0.13.0 adds the source's type icon,
  a day's date in words, and shows links and days inside the block as they read in the note (src/64-backlinks.css).


## 1.12.0 (2026-11-29)

- The ribbon in ICOR colours (2026-11-29). In the left ribbon, each ICOR for Life app now takes the colour of its
  ICOR stage, the colour of its folder in the file tree: today's daily note in Input blue; the Journal, New object, the
  SQLite dashboards and the PDF highlights panel in Control green; the Planner in Output pink; AI chat, Terminal, the
  myICOR dashboard and the Focus map in Refine orange. Obsidian's own tools keep the muted icon colour, so the apps stand
  out. Hover adds a faint tint of the same colour. Paper uses the darker paper pairs, as the rooms do.
- Keyed on each button's aria-label (src/62-ribbon.css), under the rooms guard: turning the folder colours off in Style
  Settings turns these off too. A button whose label changes falls back to the plain icon.


## 1.11.0 (2026-11-28)

- The content of a coloured folder takes that folder's colour (2026-11-28). Everything inside a stage folder, at any
  depth, now reads in the stage's colour: subfolders with their name and glyph as before, and now files and the collapse
  chevrons too, a step softer (70% of the stage colour over the row colour; chevrons at 60%), so the folder on top and
  the folder names still stand out. Hover, the open note and a selection keep their own colours.
- It works by inheritance (rooms section 1.3): the folder's container carries `--room-branch` / `--room-branch-paper`,
  and its children redefine Obsidian's own `--nav-item-color` and `--nav-collapse-icon-color`. The nearest coloured
  folder wins, so a subfolder a member coloured differently hands on its own colour. ICOR Interface 0.13.0 sets the
  branch (`data-icor-branch`) on every folder it colours; without it, the stage folders set it by full name (2.4).
- Fixed: dated folders under a stage folder ("08 Workbench/2026-11-28 ...") showed grey. The `/20` test that kept date
  trees and AI Chat sessions plain also caught them; it is gone, and date folders and sessions are in their stage too.
- The ICOR for Life banner is centred (feedback: "seems offset to the right"). The banner's box was centred, but the artwork
  inside the 640x160 image was not: 92px of transparent margin on the left and 67px on the right (dark), 133px and 117px
  (light). Both images are shifted left inside the same canvas, nothing cropped, and re-encoded at the same size.


## 1.10.0 (2026-11-28)

- The Workbench layout: without ICOR Interface, the file explorer still colours the twelve folders of ICOR for Life 3.0 by
  ICOR stage, each with its icon and its name minus the number: 02 My Life, 03 Journal, 04 Notes, 05 Contacts,
  06 Sources, 10 Files and 11 Databases (Control), 07 Planner and 08 Workbench (Output), and 09 AI in the new Refine
  colour #FFB547 (#916728 on paper, 4.5:1). The early 3.0 names keep their colours until a vault moves.

## 1.9.0 (2026-11-23)

- Tooltips are INKLINE's one tooltip (`.ik-tip`, DESIGN 13): a small solid label in the body face (600 12.5px/1.25),
  7px 10px of padding, an 8px corner, no tilt, no hand, no arrow, no shadow; paper on ink in the dark theme, ink on
  paper in the light one (new `--ink-solid` / `--ink-on-solid`). A shortcut inside one is the kbd chip. Each label
  springs in from its control's side (6px and a 0.94 scale on the SOFT spring), by Obsidian's `mod-top`, `mod-left`,
  `mod-right` and the unmarked default below. Obsidian keeps its own timing: it waits a beat before the first label and
  swaps the next one at once; it removes a label on leave, so there is no fade-out to draw. Fixed on the way: the
  1.8.0 `transform: rotate(-2deg)` replaced Obsidian's own centring transform, so every label sat half its width off
  its control; the entrance now moves only `translate` and `scale`. Reduced motion still turns it off.
- No handwriting in interface text (INKLINE DESIGN 3 and 16). The Tags pane, tag pills in properties and tags in notes
  and in the editor are quiet chips in the `.ik-chip` look (transparent, a hairline ring, the body face at 500, the
  dim ink, no marker). The word count, empty states, blockquotes, note/tip/quote/cite callouts, `%%comments%%`, canvas
  node labels and Mermaid notes are plain text in the body face in normal colours. Handwriting stays only in
  `.ink-hand` (a page's one aside) and in the opt-in `cssclasses: inkline-hand` page, which is unchanged. The unused
  `--ink-hand-overhang` is gone; Style Settings says "Turn off handwriting" and what it still reaches.
- The file-tree button row is Obsidian's. The suite launchers moved to the left ribbon, so the theme no longer styles
  `.micor-tree-slot` (centring, 24px grid, gap, margin, launcher order): the row renders as app.css draws it, with
  Obsidian's own new note, new folder, sort, auto-reveal and collapse; the banner above it is unchanged, and the
  scaffold's hides stay behind `icor-scaffold-chrome`. The settings and comments no longer say the ribbon is safe to
  hide in an ICOR for Life vault: the launchers live there now.
- Tests: `test/type.test.mjs` pins the tooltip (no rotation, body face, solid ground, 8px corner, padding, kbd chip,
  direction) and no hand font on the Tags pane, tag pills, tags, word count, empty states, quotes, callouts, comments,
  canvas labels and Mermaid notes, in both themes, alone and behind app.css. `test/header-row.test.mjs` now holds the
  button row equal to Obsidian's own and checks the tree still starts below the header (full, scaffold, narrow and
  empty row). The toggles gate probes handwriting on an `inkline-hand` page. `THEME_CSS=<path>` runs the type and
  header-row gates against another build.

## 1.8.0 (2026-11-23)

- The file tree follows the ICOR stage layout. Each top folder wears its stage's colour: Input (#5271FC) for
  00 Daily Notes and 01 Inbox, Control (#52F49A) for 02 Inner World, 03 Outer World, 04 Assets and 05 Databases,
  Output (#FD63FF) for 06 Planner; Refine has no folder. In the light theme each is darkened just enough to read
  (#4863DE, #2A7C4F, #AC43AD). Every folder inside a stage folder takes the stage colour; named ones (Journal,
  Contacts, Images...) keep their own icon. Labels are the folder name minus its number.
- Folders are matched by their full name, no longer by the number in front: a `06 AI Team` or `03 WiP` left from 2.x
  looks like any plain folder, and so do its subfolders (the AI Team subfolder icons are gone). The same folders under
  their names from before the stage layout (00 Daily Scratchpad, 02 Planner, 04 Inner World, 05 Assets,
  06 Outer World, 07 Databases) keep a colour, by stage, until the vault moves.
- These are the theme's own colours for a vault without ICOR for Life - Interface; with Interface 0.10, the vault's
  `_System/schema.json` decides.
- Style Settings says folders: "ICOR for Life folders", "Turn off folder icons and colors".
- The file-tree baseline (test/fixtures/rooms-baseline.json) is re-recorded for the stage layout, and a new test pins
  each top folder's stage colour in both themes.

## 1.7.2 (2026-11-23)

- No WiP room. ICOR for Life 3.0 has no `03 WiP`, so the theme no longer colours, labels or marks a `03` folder: one a
  migrated vault still holds looks like any other plain folder. The other rooms are unchanged.

## 1.7.1 (2026-11-21)

- The banner carries the current myICOR mark: the closed figure-eight with the right loop a little larger, one round
  marker stroke (brand/mark.svg), in place of the old symmetric infinity. Wordmark and underline unchanged.
- The properties bar: one row, opened and closed anywhere on it (with ICOR for Life - Interface 0.9), slim when folded,
  a hover; no marker ring after a click, the focus ring only for the keyboard.

## [1.7.0] - unreleased

### Changed
- Root folder `06` is labelled **Outer World** (globe icon); `AGENTS.md` is a quiet housekeeping file like README.

### Added
- **A Look switch: Flat or Gradient** (the ICOR for Life Objects plugin's
  settings, or Style Settings, ICOR for Life - INKLINE, The look). Flat is the theme as it was, and
  stays the default. Gradient puts INKLINE's brand layer on top, as
  myICOR wears it since November 2026: glass cards with depth for callouts, embeds, the
  properties panel and Bases cards, floating dialogs, menus and the
  command palette, and a soft light under the one orange action. Text,
  links and buttons never carry light. Needs the Style Settings plugin to
  switch; without it the theme stays Flat.

## [1.6.2] - 2026-09-17

### Fixed
- **"New note" is hidden again on Obsidian 1.13.7, and in every interface
  language.** The scaffold's chrome option hides New note, New folder and
  Change sort order from the file-tree toolbar. Obsidian renamed the New
  note icon, and the theme still named only the two older names, so on
  1.13.7 the hide held only for people running Obsidian in English and the
  button came back for everyone else. All three names are now listed, so
  the option does the same thing on every build and in every language.
  This is the scaffold option `Reduce Obsidian's own controls`, which is
  off unless you turn it on; a vault that leaves it off is unaffected.
- **The file-explorer toolbar puts the app launchers first and Obsidian's
  own buttons after them, in Obsidian's own order.** Obsidian's
  auto-reveal button came back to that row with ICOR for Life - Interface
  0.7.0, and the theme had no place for it, so it sat in the middle of the
  launchers. The row now reads as two groups: everything that opens
  something, then everything that acts on the file tree, ending with
  collapse-all. Nothing was added or taken away, and the row keeps its
  spacing.

### Changed
- `test/header-row.test.mjs` measures the theme's own hide rule instead of
  a hand-written copy of it, and measures the auto-reveal button, which it
  had never seen. The row is checked twice now, once with the scaffold
  option on (four buttons, 108px) and once off (seven buttons, 192px),
  behind every Obsidian build on the machine. Eleven of its checks were
  watched fail against 1.6.1 before the fix landed.

Nothing else changed in this release. `minAppVersion` stays at 1.5.8, so
every vault that could install 1.6.1 can install 1.6.2.

[1.6.2]: https://github.com/myICOR/icor-for-life-inkline/releases/tag/1.6.2

## [1.6.1] - 2026-09-15

### Fixed
- **The file-explorer toolbar row grows when a narrow sidebar wraps its
  icons instead of painting them over the tree. Reported by Olivier Van
  Biervliet in the theme channel.** Obsidian's own toolbar wraps onto a
  second line once the left sidebar is narrow enough. The theme had pinned
  that row to a fixed height of 24px, which cannot grow, so the second line
  rendered outside the row and painted over the top of the file tree. The
  row now carries a minimum height rather than a fixed one: one line looks
  exactly as it did, and two lines get the room they need. Six controls
  wrap at a pane of 180px, seven at 216px.
- A measured gate for it in `test/header-row.test.mjs`, watched red against
  the 1.6.0 CSS first: six controls in a 180px pane, the row measures 52px,
  and no control's bottom edge sits below the row's own bottom edge.

Nothing else changed in this release. `minAppVersion` stays at 1.5.8, so
every vault that could install 1.6.0 can install 1.6.1.

[1.6.1]: https://github.com/myICOR/icor-for-life-inkline/releases/tag/1.6.1
