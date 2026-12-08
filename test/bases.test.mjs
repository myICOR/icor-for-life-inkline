/* BASES (2.5.0, src/87-bases.css; ICOR-69).
 *
 * The INKLINERL look for Bases: 32 px rows (44 on touch) set ONLY through
 * --bases-table-row-height, which Obsidian's scroller reads; no row or cell
 * height of our own; one hairline per row and no grid; quiet heads without
 * icons; the toolbar on the header height with its words kept for screen
 * readers; chips 22 px with 8 px sides that stay visible on a hovered row;
 * names never underlined and cut with an ellipsis; flat cards with a ring and
 * 16 px inside; a group head 8 px above its rows; no marker, done is the one
 * state in colour. Rendered on Obsidian's own DOM (read off the app, 1.15.1)
 * in both rooms, with the theme alone and behind every app.css this machine
 * has. THEME_CSS=<path> renders another build: 2.4.2 fails here.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { dumpDom } from './chrome.mjs';
import { hostBuilds } from './obsidian-host.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const themeCss = readFileSync(process.env.THEME_CSS || resolve(repo, 'theme.css'), 'utf8');
const src = readFileSync(resolve(repo, 'src/87-bases.css'), 'utf8');
const dir = mkdtempSync(join(tmpdir(), 'inkline-bases-'));
const TEXT = { 'theme-dark': [246, 243, 236], 'theme-light': [9, 10, 12] };
const rgb = (c) => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
const near = (got, want, what) => assert.ok(rgb(got).every((v, i) => Math.abs(v - want[i]) <= 2), `${what}: got ${got}, want rgb(${want.join(', ')})`);
const icon = '<svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16v16H4z"></path></svg>';
const item = (cls, label, id) => `<div class="bases-toolbar-item ${cls}" id="${id}"><div class="text-icon-button tappable" tabindex="0" role="button"><span class="text-button-icon">${icon}</span><span class="text-button-label">${label}</span></div></div>`;
const pill = (name, id = '') => `<div class="multi-select-pill ico-typed-pill" style="--ico-ct: rgb(82, 244, 154)" ${id ? `id="${id}"` : ''} tabindex="0"><div class="multi-select-pill-content internal-link">${name}</div></div>`;
const row = (i, name, pills) => `<div class="bases-tr" id="r${i}" style="top: ${i * 32}px; width: 900px;">
  <div class="bases-td" data-property="file.name" id="r${i}-name" style="inset-inline-start: 0px; width: 200px;"><div class="bases-table-cell bases-rendered-value markdown-rendered" id="r${i}-cell"><span class="internal-link ico-base-name" id="r${i}-link" data-href="x.md" style="--ico-ct: rgb(248, 167, 62)">${name}</span></div></div>
  <div class="bases-td" data-property="note.target_date" style="inset-inline-start: 200px; width: 140px;"><div class="bases-table-cell bases-metadata-value metadata-property-value" data-property-type="date"><input class="metadata-input metadata-input-text mod-date" type="date" value="2027-02-11"><div class="clickable-icon" id="r${i}-dateicon">${icon}</div></div></div>
  <div class="bases-td" data-property="note.key_elements" style="inset-inline-start: 340px; width: 560px;"><div class="bases-table-cell bases-metadata-value metadata-property-value" data-property-type="multitext"><div class="multi-select-container" id="r${i}-ms">${pills}<div class="multi-select-input" contenteditable="true" tabindex="-1"></div></div></div></div>
</div>`;

function fixture(room, host, touch) {
  return `<!doctype html><html><head><style>* { box-sizing: border-box; } body { margin: 0; width: 1600px; height: 1400px; }</style>
  <style>${host ? host.css : ''}</style><style>${themeCss}</style></head>
  <body class="${room} mod-macos is-frameless obsidian-app is-focused${touch ? ' is-mobile' : ''}"><div class="workspace" style="display: block">
  <div class="workspace-leaf" style="position: absolute; top: 0; left: 0; width: 1000px; height: 700px"><div class="workspace-leaf-content" data-type="bases"><div class="view-header" id="vh" style="height: 40px"></div><div class="view-content">
    <div class="bases-header" id="bh"><div class="bases-toolbar" id="tb">
      ${item('bases-toolbar-views-menu', 'All goals', 'views')}${item('bases-toolbar-results-menu bases-toolbar-result-count', '13 results', 'count')}
      ${item('bases-toolbar-sort-menu', 'Sort', 'sort')}${item('bases-toolbar-filter-menu', 'Filter', 'filter')}${item('bases-toolbar-new-item-menu', 'New', 'new')}
    </div></div>
    <div class="bases-view is-grouped" data-view-type="table" id="view"><div class="bases-table-container" id="tc">
      <div class="bases-thead" id="thead"><div class="bases-tr" id="th-row"><div class="bases-td" draggable="true" style="width: 200px" id="th"><div class="bases-table-header" id="th-head"><div class="bases-table-header-label"><div class="bases-table-header-icon" id="th-icon">${icon}</div><div class="bases-table-header-name" id="th-name">Name</div></div></div></div></div></div>
      <div class="bases-table" id="t1"><div class="bases-group-heading mod-collapsible" id="gh"><div class="bases-group-property" id="gh-prop">Status</div><div class="bases-group-value">Open</div></div>
        <div class="bases-tbody" id="tbody" style="height: 96px; position: relative">${row(0, 'Ride the Timberline 100 in under six hours and a very long name that will not fit', pill('Health', 'p0'))}${row(1, 'Acquire Polar Mechanical', pill('Company'))}${row(2, 'Sleep seven hours', pill('Health'))}</div></div>
    </div></div>
    <div class="bases-view is-grouped" data-view-type="cards" id="cview" style="position: relative; height: 300px"><div class="bases-cards-container" id="cc">
      <div class="bases-group-heading" id="cgh-test" style="opacity: 0; pointer-events: none; z-index: -1;">Fj</div>
      <div class="bases-group-heading mod-collapsible" id="cgh" style="position: absolute; top: 0px;"><div class="bases-group-value">Open</div></div>
      <div class="bases-cards-group" id="cg" style="top: 44px; width: 300px; height: 200px"><div class="bases-cards-item" id="card" style="width: 280px; height: 160px; top: 0; left: 0">
        <div class="bases-cards-property mod-title" id="card-title" style="top: 16px; inset-inline: 16px"><div class="bases-cards-label">Name</div><div class="bases-cards-line bases-rendered-value" id="card-title-line">Ride 4,000 miles</div></div>
        <div class="bases-cards-property" style="top: 50px; inset-inline: 16px"><div class="bases-cards-label" id="card-label">Target</div><div class="bases-cards-line bases-rendered-value" id="card-line">11/02/2026</div></div>
      </div></div>
    </div></div>
  </div></div></div>
  </div><pre id="out"></pre>
  <script>
  const q = (s) => document.querySelector(s);
  const cs = (s, p) => getComputedStyle(q(s), p);
  const box = (s) => q(s).getBoundingClientRect();
  document.fonts.ready.then(() => {
    document.getElementById('out').textContent = JSON.stringify({
      rowVar: cs('#view').getPropertyValue('--bases-table-row-height').trim(),
      rowH: cs('#r0').height, tdH: cs('#r0-name').height,
      tbodyShadow: cs('#tbody').boxShadow, linkColor: cs('#r0-link').color, pillText: cs('#p0 .multi-select-pill-content').color, picker: cs('#r0 input', '::-webkit-calendar-picker-indicator').opacity,
      rowShadow: cs('#r1').boxShadow, theadRowShadow: cs('#th-row').boxShadow, cellShadow: cs('#r0-name').boxShadow,
      thIcon: cs('#th-icon').display, theadBg: cs('#thead').backgroundColor, theadPos: cs('#thead').position, thName: { size: cs('#th-name').fontSize, color: cs('#th-name').color },
      bh: box('#bh').height, vh: box('#vh').height,
      labels: { sort: [cs('#sort .text-button-label').display, box('#sort .text-button-label').width, cs('#sort .text-button-label').opacity], views: box('#views .text-button-label').width, newer: box('#new .text-button-label').width, countIcon: cs('#count .text-button-icon').display },
      items: ['#views', '#count', '#sort', '#filter', '#new'].map((s) => [box(s).left, box(s).right]),
      link: { deco: cs('#r0-link').textDecorationLine, overflow: cs('#r0-link').textOverflow, w: box('#r0-link').width, cellW: box('#r0-name').width },
      pill: { h: box('#p0').height, l: cs('#p0').paddingLeft, r: cs('#p0').paddingRight, bg: cs('#p0').backgroundColor, w: box('#p0').width, text: q('#p0 .multi-select-pill-content').scrollWidth <= q('#p0 .multi-select-pill-content').clientWidth + 0.5 },
      dateIcon: cs('#r0-dateicon').opacity,
      gh: { h: box('#gh').height, toRows: box('#tbody').top - box('#gh').bottom, prop: cs('#gh-prop').display, bg: cs('#gh').backgroundColor },
      card: { pad: cs('#card').padding, shadow: cs('#card').boxShadow, label: cs('#card-label').color, line: cs('#card-line').color, linePad: cs('#card-line').paddingLeft, titleW: cs('#card-title-line').fontWeight },
      cgh: { testH: box('#cgh-test').height, realH: box('#cgh').height, toCards: box('#cg').top - box('#cgh').bottom },
    });
  });
  </script></body></html>`;
}

function render(room, host, touch = false) {
  const file = join(dir, `bases-${room}-${host ? host.version : 'none'}${touch ? '-touch' : ''}.html`);
  writeFileSync(file, fixture(room, host, touch));
  /* a mouse (hover: hover, pointer: fine), as on the Mac; headless Chrome reports neither on its own */
  const m = dumpDom(file, ['--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4']).match(/<pre id="out">([\s\S]*?)<\/pre>/);
  assert.ok(m && m[1].trim(), 'the fixture printed nothing');
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
}

test('the source never sets a height on a row or a cell: the scroller places rows from --bases-table-row-height', () => {
  const rules = src.replace(/\/\*[\s\S]*?\*\//g, '').split('}').map((r) => r.split('{'));
  for (const [sel, body] of rules) {
    if (!sel || !body) continue;
    if (/\.bases-(tr|td)\b(?![\w-])/.test(sel.split(',').map((s) => s.trim().split(/\s+/).pop()).join(' '))) {
      assert.doesNotMatch(body, /(^|;|\s)(min-|max-)?height\s*:/, `a height on a row or cell: ${sel.trim()}`);
    }
  }
  assert.match(src, /--bases-table-row-height:\s*var\(--ik-row-dense, 32px\)/);
  assert.match(src, /@media \(pointer: coarse\)\s*{\s*body\s*{\s*--bases-table-row-height:\s*var\(--ik-touch, 44px\)/);
});

test('no marker and no raw colour in the Bases layer; done is the one state with a colour', () => {
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(code, /--ik-marker|#ff5a2d/i);
  const hex = code.match(/#[0-9a-f]{3,8}\b/gi) || [];
  assert.deepEqual(hex, [], 'no raw colour: the work states are tokens of the rooms (10-theme.css, 2.6.0)');
  const rooms = readFileSync(new URL('../src/10-theme.css', import.meta.url), 'utf8');
  assert.match(rooms, /--ik-state-done: var\(--ik-positive\)/);
  assert.match(rooms, /--ik-positive: #5bb46f/);
  assert.match(rooms, /--ik-positive: #2f8a55/);
});

for (const host of [null, ...hostBuilds()]) {
  for (const room of ['theme-dark', 'theme-light']) {
    const label = `[${room === 'theme-dark' ? 'ink' : 'paper'}, ${host ? `behind app.css ${host.version}` : 'theme alone'}]`;
    const r = render(room, host);

    test(`rows are 32 px through Obsidian's variable ${label}`, () => {
      assert.equal(r.rowVar, '32px');
      if (host) assert.equal(r.rowH, '32px');
    });

    if (host) test(`one hairline per row, none over the head or between columns ${label}`, () => {
      assert.match(r.rowShadow, /inset/, `a row's line is ${r.rowShadow}`);
      assert.equal(r.theadRowShadow, 'none', 'app.css still draws a line above the head row');
      assert.equal(r.cellShadow, 'none', 'a column line is still drawn');
      assert.equal(r.tbodyShadow, 'none', 'a line under the body doubles the last row\'s line');
    });

    test(`quiet heads: no icon (behind app.css, which reads the variable), 12 px ${label}`, () => {
      if (host) assert.equal(r.thIcon, 'none');
      assert.equal(r.thName.size, '12px');
    });

    if (host) test(`the sticky head is opaque, so rows scrolling under it never show through ${label}`, () => {
      assert.equal(r.theadPos, 'sticky');
      assert.ok(!/rgba\(.*, 0\)$|transparent/.test(r.theadBg), `the head's ground is ${r.theadBg}`);
      assert.match(src, /--bases-table-summary-background: var\(--background-primary\)/);
    });

    if (host) test(`the toolbar is on the header height; menu words are clipped, not removed; the count and New keep theirs ${label}`, () => {
      assert.equal(r.bh, 40, `the toolbar is ${r.bh} px, not Obsidian's --header-height (40 px)`);
      assert.equal(r.labels.sort[0], 'block', 'the Sort label is display: none, so the button has no name');
      assert.ok(r.labels.sort[1] <= 2 && r.labels.sort[2] === "0", `the Sort label still shows: ${JSON.stringify(r.labels)}`);   // hidden by opacity, not clip-path (the directory's CSS scan, 8 Dec 2026)
      assert.ok(r.labels.views > 20 && r.labels.newer > 15, 'the views menu or New lost its word');
      assert.equal(r.labels.countIcon, 'none');
    });

    if (host) test(`the toolbar items do not overlap (rule 19) ${label}`, () => {
      for (let i = 1; i < r.items.length; i++) assert.ok(r.items[i][0] >= r.items[i - 1][1] - 0.5, `items ${i - 1} and ${i} overlap: ${JSON.stringify(r.items)}`);
    });

    if (host) test(`a name is never underlined and ends in an ellipsis ${label}`, () => {
      assert.equal(r.link.deco, 'none');
      assert.equal(r.link.overflow, 'ellipsis');
      assert.ok(r.link.w < r.link.cellW, `the name runs past its cell (${r.link.w} of ${r.link.cellW})`);
    });

    if (host) test(`chips: 22 px, 8 px sides, filled, the name not cut short ${label}`, () => {
      assert.equal(r.pill.h, 22);
      assert.equal(r.pill.l, '8px'); assert.equal(r.pill.r, '8px');
      assert.notEqual(r.pill.bg, 'rgba(0, 0, 0, 0)', 'a chip has no fill, so a hovered row could hide it');
      assert.ok(r.pill.text, '"Health" is cut short in a 560 px cell');
    });

    if (host) test(`a date's icons (link and calendar) show on hover only ${label}`, () => {
      assert.equal(r.dateIcon, '0');
      /* getComputedStyle cannot read ::-webkit-calendar-picker-indicator, so the rule is checked in the source */
      assert.match(src, /@media \(hover: hover\)[\s\S]*input::-webkit-calendar-picker-indicator { opacity: 0; }/);
    });

    if (host) test(`names and chip words are in the text colour, never the type colour (5 Dec) ${label}`, () => {
      near(r.linkColor, TEXT[room], 'a name');
      near(r.pillText, TEXT[room], "a chip's words");
    });

    if (host) test(`a table's group head: 36 px, 8 px above its rows, its value without "Status:" ${label}`, () => {
      assert.equal(r.gh.h, 36);
      assert.ok(r.gh.toRows >= 8 - 0.5, `${r.gh.toRows} px between the head and its rows`);
      assert.equal(r.gh.prop, 'none');
    });

    if (host) test(`cards: flat with a ring, 16 px inside, labels quiet, values flush ${label}`, () => {
      assert.equal(r.card.pad, '16px');
      assert.ok(r.card.shadow.split(/,(?![^(]*\))/).every((x) => /inset/.test(x)), `a card casts a shadow: ${r.card.shadow}`);
      assert.notEqual(r.card.label, r.card.line, 'a label and its value in one colour');
      assert.equal(r.card.linePad, '0px');
      assert.equal(r.card.titleW, '500');
    });

    if (host) test(`a cards group head keeps 8 px above its cards, and Obsidian still measures 44 px ${label}`, () => {
      assert.equal(r.cgh.testH, 44);
      assert.ok(r.cgh.toCards >= 8 - 0.5, `${r.cgh.toCards} px`);
    });
  }
  if (host) test(`44 px rows and group heads on touch [behind app.css ${host.version}]`, () => {
    const t = render('theme-dark', host, true);
    assert.equal(t.rowVar, '44px');
    assert.equal(t.gh.h, 44);
  });
}
