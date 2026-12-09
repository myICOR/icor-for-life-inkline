/* CALM NOTES (2.7.0, ICOR-75): the person's words carry the page. 5 Dec 2026: "it looks very cluttered right
 * now and maybe if you give it the INKLINERL treatment too, it can be calmed down?" The design: 08 Workbench/
 * 2026-12-04 Linear UI study and INKLINER upgrade/design - Calm notes.md. Read from src/91-calm.css and the built
 * theme.css. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/91-calm.css', import.meta.url), 'utf8');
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

test('the layer is in the build, after everything else it adjusts', () => {
  assert.ok(layerAt('91-calm.css') > layerAt('89-notes.css'));
});

test('the size variables sit on the rooms, so they win over 10-theme\'s room blocks in the built theme', () => {
  // the last declaration of --inline-title-size on a room selector in theme.css is ours
  const decls = [...built.matchAll(/([^{}]*)\{[^}]*--inline-title-size:\s*([^;]+);/g)].map((m) => [m[1].trim().split('\n').pop(), m[2].trim()]);
  const last = decls[decls.length - 1];
  assert.equal(last[1], '22px', `the last --inline-title-size is ${last[1]} (${last[0]})`);
  assert.match(css, /body\.theme-dark,\nbody\.theme-light \{\n  --ink-content-body/);
});

test('one title size for every note: 22 px, 600, a 28 px line', () => {
  const t = rule('.inline-title {');
  assert.match(t, /font-size: 22px/);
  assert.match(t, /line-height: 28px/);
  assert.match(t, /font-weight: 600/);
});

test('the body on a 26 px rhythm, H2 17 / 24 px 600 with 24 above and 8 below in reading view, bullets in text-3', () => {
  assert.match(css, /--ink-content-lh: 1\.7333;/);
  assert.match(rule('.markdown-rendered h2,'), /font-size: 17px;\s*line-height: 24px;\s*font-weight: 600/);
  assert.match(rule('.markdown-rendered h2 {'), /margin-top: 24px;\s*margin-bottom: 8px/);
  assert.match(css, /--list-marker-color: var\(--ik-text-3\)/);
});

test('checkboxes: an open 16 px square ring in text-3, done a green check with text-2 words and no strike-through', () => {
  const open = rule('.markdown-rendered input[type=checkbox].task-list-item-checkbox,');
  assert.match(open, /width: 16px/);
  assert.match(open, /border: 1\.5px solid var\(--ik-text-3\)/);
  assert.match(open, /border-radius: 4px/);
  assert.match(rule('.markdown-rendered input[type=checkbox].task-list-item-checkbox:checked::after,'), /background-color: var\(--ik-state-done\)/);
  assert.match(css, /--checklist-done-decoration: none/);
  assert.match(rule('.markdown-rendered .task-list-item.is-checked,'), /color: var\(--ik-text-2\);\s*text-decoration: none/);
});

test('properties are quiet rows: no heading, no box, 28 px rows, a 112 px label column in 12 px text-2, empty ones folded until focus', () => {
  assert.match(rule('body:not(.icor-props-folding) .metadata-container > .metadata-properties-heading {'), /display: none/);
  const box = rule('body:not(.icor-props-folding) .metadata-container,');
  assert.match(box, /--metadata-label-width: 112px/);
  assert.match(box, /border: 0/);
  assert.match(box, /box-shadow: none/);
  assert.match(box, /background: transparent/);
  assert.match(rule('body:not(.icor-props-folding) .metadata-container .metadata-property {'), /min-height: 28px/);
  assert.match(rule('body:not(.icor-props-folding) .metadata-container .metadata-property > .metadata-property-key :is('), /color: var\(--ik-text-2\);\s*font-size: var\(--ik-t-meta, 12px\)/);
  assert.match(css, /\.metadata-container:not\(:focus-within\) \.metadata-property:is\(\.ico-prop-empty,/);
  // ICOR Interface's own fold option keeps its header row
  assert.ok(!/^\.metadata-container/m.test(css.slice(css.indexOf('the properties block: a note'), css.indexOf('the type chip and the title'))), 'a properties rule that ignores Interface\'s fold option');
});

test('glyph colours per stage: the light in Ink, a deeper value on Paper (3:1 or more on #F6F3EC)', () => {
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const paper = lum('#f6f3ec');
  const light = rule('.theme-light {');
  for (const stage of ['input', 'control', 'output', 'refine', 'teams']) {
    const m = new RegExp(`--ik-glyph-${stage}: (#[0-9a-f]{6})`).exec(light);
    assert.ok(m, `no paper glyph for ${stage}`);
    const ratio = (paper + 0.05) / (lum(m[1]) + 0.05);
    assert.ok(ratio >= 3, `${stage} ${m[1]} is ${ratio.toFixed(2)}:1 on paper`);
    assert.match(rule('.theme-dark {'), new RegExp(`--ik-glyph-${stage}: var\\(--ik-glow-${stage}\\)`));
  }
});

test('the mentions 40 px under the note behind one rule; the editor\'s foot 32 px; no marker and no raw colour outside the glyph table', () => {
  assert.match(rule('.markdown-source-view.mod-cm6 .cm-sizer > .embedded-backlinks,'), /margin-top: 40px/);
  assert.match(css, /padding-bottom: 32px !important/);
  assert.doesNotMatch(css, /--ik-marker|#ff5a2d/i);
  const rest = css.replace(/\.theme-light \{[^}]*\}/, '');
  assert.doesNotMatch(rest.replace(/\/\*[\s\S]*?\*\//g, ''), /#[0-9a-f]{3,6}\b/i, 'a raw colour');
});
