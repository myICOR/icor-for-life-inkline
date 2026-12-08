/* AI EXPANSION CARD (2.9.0, ICOR-78): what the AI added stands apart. 5 Dec 2026: "I want the AI Expansion
 * INKLINERL designed like a Card, so it stands out as a separate content vs my personal content." The design:
 * 08 Workbench/2026-12-04 Linear UI study and INKLINER upgrade/design - AI Expansion card.md. Read from
 * src/93-aix.css and the built theme.css. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const raw = readFileSync(new URL('../src/93-aix.css', import.meta.url), 'utf8');
const css = raw.replace(/\/\*[\s\S]*?\*\//g, '');
const built = readFileSync(new URL('../theme.css', import.meta.url), 'utf8');
const rule = (sel) => { const i = css.indexOf(sel); assert.ok(i >= 0, `no rule for ${sel}`); const o = css.indexOf('{', i); return css.slice(o + 1, css.indexOf('}', o)); };

/* Where a src/ layer lands in the built file: its first whole rule (theme.css ships without comments since 3.0.1, so a
   layer is found by its rules, not its title; whitespace is compared loosely). */
const flat = (s) => s.replace(/\s+/g, ' ');
const layerAt = (file) => {
  const src = readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').trim();
  const first = flat(src.slice(0, src.indexOf('}') + 1));
  const all = flat(built);
  assert.equal(all.split(first).length - 1, 1, `${file}: its first rule is not in theme.css exactly once`);
  return all.indexOf(first);
};

test('the layer is in the build, after calm notes (whose glyph table it reads)', () => {
  assert.ok(layerAt('93-aix.css') > layerAt('91-calm.css'));
});

test('the class contract is drawn: ik-aix, --first, --last, --fold, __label, and the glyph variable', () => {
  for (const c of ['.ik-aix', '.ik-aix--first', '.ik-aix--last', '.ik-aix--fold', '.ik-aix__label', '.ik-aix--blank', '.ik-aix--in', '.ik-aix-hide', '.ik-aix-gap', '.ik-aix-orig', '.is-edit', '.ik-aix__tg', '.ik-aix__ex']) assert.ok(css.includes(c), c);
  assert.match(rule('.theme-dark,\n.theme-light {'), /--aix-glyph: var\(--ik-glyph-refine\)/);
});

test('a flat card: a 1 px ring in border-2, the surface fill, the 12 px corner token, 16 px inside; no shadow', () => {
  const lp = rule('.cm-line.ik-aix::before {');
  assert.match(lp, /border: 1px solid var\(--ik-border-2\)/);
  assert.match(lp, /background: var\(--ik-surface\)/);
  const rd = rule('.markdown-rendered .ik-aix::before {');
  assert.match(rd, /border: 1px solid var\(--ik-border-2\)/);
  assert.match(rd, /background: var\(--ik-surface\)/);
  assert.match(rule('.markdown-rendered .ik-aix {'), /padding: 0 var\(--aix-side\)/);
  assert.match(css, /--aix-pad: 16px/);
  assert.match(css, /border-radius: var\(--ik-r-md\)/);
  // the card does not float: the only shadows are the side strips beside a table, callout or embed in Live Preview
  // (2.10.0), drawn with no blur and no spread (ring and fill beside the block, never under it)
  for (const m of css.matchAll(/box-shadow:([^;]+);/g)) {
    for (const part of m[1].split(/,(?![^(]*\))/)) {
      const nums = part.replace(/var\([^)]*\)\)?|calc\([^)]*\)/g, (x) => (/^calc/.test(x) ? '1px' : '')).match(/-?[\d.]+px/g) || [];
      assert.ok(!nums[2] || parseFloat(nums[2]) === 0, `the card does not float: ${part.trim()}`);
    }
  }
});

test('24 px above the card and 16 px under it; 8 px inside an inline object', () => {
  assert.match(rule('.cm-line.ik-aix--first {'), /padding-top: calc\(24px \+ 1px \+ var\(--aix-pad\)\)/);
  assert.match(rule('.cm-line.ik-aix--last {'), /padding-bottom: calc\(var\(--aix-pad\) \+ 1px \+ 16px\)/);
  assert.match(rule('.markdown-rendered .ik-aix--first {'), /margin-top: 24px/);
  assert.match(rule('.markdown-rendered .ik-aix--last {'), /margin-bottom: 16px/);
  // reading view: real room between the blocks (8 px under the label, 10 px between paragraphs), bridged by the ring
  assert.match(rule('.markdown-rendered .ik-aix--first + .ik-aix {'), /margin-top: 8px/);
  assert.match(rule('.markdown-rendered .ik-aix--first + .ik-aix::before {'), /top: -8px/);
  // Live Preview: the blank line above the card is the 24 px room (8 px in a box), the one under the label 8 px
  assert.match(rule('.cm-line.ik-aix-gap.ik-aix-gap--space { height'), /^ 24px; $|24px/);
  assert.match(css, /\.cm-line\.ik-aix--blank\.ik-aix--space \{ height: 8px; \}/);
  assert.match(rule('.cm-line.ik-aix--in.ik-aix--first {'), /padding-top: calc\(8px \+ 1px \+ var\(--aix-pad\)\)/);
});

test('Live Preview lines never get a vertical margin (CodeMirror measures them); the sides beat Obsidian\'s !important', () => {
  const lines = [...css.matchAll(/([^{}]*\.cm-line[^{}]*)\{([^}]*)\}/g)];
  for (const [, sel, body] of lines) assert.doesNotMatch(body, /margin(-top|-bottom|-block)?:\s*(?!0)[^;]*\d+px/, `vertical margin on ${sel.trim()}`);
  assert.match(rule('.markdown-source-view.mod-cm6 .cm-content > .cm-line.ik-aix {'), /margin-inline: var\(--aix-side\) !important/);
});

test('the label: 16 px row, 12 px 500 text-2, a 13 px glyph in the Refine place colour; the raw heading on the same row', () => {
  const l = rule('.ik-aix__label {');
  assert.match(l, /height: 16px/);
  assert.match(l, /font-size: var\(--ik-t-meta\)/);
  assert.match(l, /font-weight: 500/);
  assert.match(l, /color: var\(--ik-text-2\)/);
  const g = rule('.ik-aix__label .ik-aix__glyph {');
  assert.match(g, /width: 13px/);
  assert.match(g, /color: var\(--aix-glyph\)/);
  assert.match(rule('.markdown-source-view.mod-cm6 .cm-line.ik-aix--first.HyperMD-header,'), /line-height: 16px/);
  assert.match(rule('.markdown-source-view.mod-cm6 .cm-line.ik-aix--first .cm-formatting-header {'), /color: var\(--ik-text-3\)/);
});

test('the cursor inside: the ring turns text-3, nothing moves', () => {
  assert.match(rule('.cm-line.ik-aix.is-edit::before {'), /^\s*border-color: var\(--ik-text-3\);\s*$/);
});

test('the folded row: 40 px, 16 px left and 12 px right, the first words in 13.5 px text-2, a 24 px button; 44 px on touch', () => {
  const f = rule('.ik-aix.ik-aix--fold {');
  assert.match(f, /height: 40px/);
  assert.match(f, /padding: 0 12px 0 var\(--aix-pad\)/);
  assert.match(rule('.ik-aix--fold .ik-aix__ex {'), /color: var\(--ik-text-2\);\s*font-size: var\(--ik-t-ui\)/);
  assert.match(rule('.ik-aix__tg {'), /width: 24px;\s*height: 24px/);
  assert.match(css, /@media \(pointer: coarse\) \{\s*\.ik-aix\.ik-aix--fold \{ height: auto; min-height: var\(--ik-touch, 44px\); \}/);
});

test('the Journal view\'s line: 20 px, the glyph, "AI expansion" in 500, the first words cut with an ellipsis; no card in a card', () => {
  const l = rule('.icj-card__aix {');
  assert.match(l, /height: 20px/);
  assert.doesNotMatch(l, /border|background/);
  assert.match(rule('.icj-card__aix-ex {'), /text-overflow: ellipsis/);
});

test('reading view without ICOR Journal: the :has() fallback finds the heading and the blocks up to the next # or ##', () => {
  assert.match(css, /\.el-h2:not\(\.ik-aix\):has\(> h2\[data-heading="AI Expansion" i\]\)/);
  assert.match(css, /:not\(\.el-h2:has\(> h2\[data-heading="AI Expansion" i\]\) ~ :is\(\.el-h1, \.el-h2\) ~ \*\)/);
  assert.match(css, /content: "AI expansion"/);
  // Original Text is hidden by the fallback only when the entry has the card
  assert.match(css, /\.markdown-rendered:has\(> \.markdown-preview-sizer > \.el-h2 > h2\[data-heading="AI Expansion" i\]\) \.el-h2:has\(> h2\[data-heading="Original Text" i\]\)/);
});

test('only tokens: no raw colour, no marker', () => {
  assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i, 'a raw colour');
  assert.doesNotMatch(css, /--ik-marker|--ink-marker|--interactive-accent/, 'the marker');
});
