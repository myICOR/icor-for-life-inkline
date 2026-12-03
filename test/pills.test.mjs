/* THE PILL GATE: a property's pills are chips, one line each (2.3.4).
 *
 * Tom, 3 Dec 2026, with a screenshot of a Projects row: "the badges shouldn't
 * look like this with two lines". A link pill was a fully rounded capsule and
 * its name broke onto a second line (38 px tall), because app.css gives the
 * label word-break: break-word and never nowrap. INKLINER's corner law makes a
 * chip 6 px, and a chip is one line: a long name ends in "…", several pills
 * wrap as whole chips to the next line, never inside one.
 *
 * Measured in a real engine, both rooms, with the theme alone and behind every
 * Obsidian app.css this machine has. THEME_CSS=<path> renders another build:
 * 2.3.3 fails here (999px corners, a 38 px two-line pill).
 *
 * Chrome is REQUIRED, as in the other geometry gates.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { CHROME, dumpDom } from './chrome.mjs';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { hostBuilds } from './obsidian-host.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const themeCss = readFileSync(process.env.THEME_CSS || resolve(repo, 'theme.css'), 'utf8');

const LONG = 'Q4 board deck for the annual shareholder meeting in Copenhagen';

function fixture(room, host) {
  const pill = (id, text, cls = 'internal-link') => `
        <div class="multi-select-pill" id="${id}" tabindex="0">
          <div class="multi-select-pill-content ${cls}" id="${id}c">${text}</div>
          <div class="multi-select-pill-remove-button"><svg width="12" height="12"></svg></div>
        </div>`;
  return `<!doctype html><html><head><style>
  * { box-sizing: border-box; }
  body { margin: 0; width: 900px; height: 700px; }
  </style>
  <style>${host ? host.css : ''}</style>
  <style>${themeCss}</style></head>
  <body class="${room} mod-macos is-frameless obsidian-app">
  <div style="width: 460px"><div class="metadata-container"><div class="metadata-content"><div class="metadata-properties">
    <div class="metadata-property" data-property-key="projects" data-property-type="multitext">
      <div class="metadata-property-key"><input class="metadata-property-key-input" value="projects"></div>
      <div class="metadata-property-value" id="row">
        <div class="multi-select-container" id="box">${pill('short', 'Henrik Berg')}${pill('long', LONG)}${pill('next', 'Website')}
          <div class="multi-select-input" contenteditable="true"></div>
        </div>
      </div>
    </div>
    <div class="metadata-property" data-property-key="tags" data-property-type="tags">
      <div class="metadata-property-key"><input class="metadata-property-key-input" value="tags"></div>
      <div class="metadata-property-value" data-property-type="tags">
        <div class="multi-select-container">${pill('tag', 'method', '')}</div>
      </div>
    </div>
  </div></div></div></div>
  <div class="bases-table-container"><div class="bases-td" style="width: 160px">
    <div class="multi-select-container">${pill('cell', LONG)}</div>
  </div></div>

  <pre id="out"></pre>
  <script>
  const q = (s) => document.querySelector(s);
  const box = q('#box').getBoundingClientRect();
  const one = (id) => {
    const el = q('#' + id), c = q('#' + id + 'c');
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el), ccs = getComputedStyle(c);
    return {
      top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height,
      radius: cs.borderTopLeftRadius, ws: cs.whiteSpace,
      cws: ccs.whiteSpace, overflow: ccs.textOverflow, cut: c.scrollWidth > c.clientWidth + 1,
      lines: Math.round(c.getBoundingClientRect().height / (parseFloat(ccs.lineHeight) || parseFloat(ccs.fontSize))),
      cheight: c.getBoundingClientRect().height,
    };
  };
  const pills = {};
  for (const id of ['short', 'long', 'next', 'tag', 'cell']) pills[id] = one(id);
  document.getElementById('out').textContent = JSON.stringify({ box: { left: box.left, right: box.right }, pills });
  </script></body></html>`;
}

const dir = mkdtempSync(join(tmpdir(), 'inkline-pills-'));
let shot = 0;
const cache = new Map();

function render(room, host) {
  const key = `${room}|${host ? host.version : ''}`;
  if (cache.has(key)) return cache.get(key);
  const file = join(dir, `p${shot++}.html`);
  writeFileSync(file, fixture(room, host));
  let dom;
  try {
    dom = dumpDom(file, ['--hide-scrollbars']);
  } catch (e) {
    assert.fail(`could not run Chrome at ${CHROME}; this gate measures layout and `
      + `fails rather than skipping. Set CHROME_BIN. Underlying error: ${e && e.message}`);
  }
  const m = dom.match(/<pre id="out">([^<]*)<\/pre>/);
  assert.ok(m && m[1], 'the fixture produced no measurement; the page script did not run');
  const parsed = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
  cache.set(key, parsed);
  return parsed;
}

function suite(room, host) {
  const tag = ` [${room === 'theme-dark' ? 'ink' : 'paper'}, ${host ? `behind app.css ${host.version}` : 'theme alone'}]`;
  const r = () => render(room, host);

  test('a pill is a chip: a 6 px corner, never a capsule' + tag, () => {
    for (const [id, p] of Object.entries(r().pills)) assert.equal(p.radius, '6px', `the ${id} pill has a ${p.radius} corner`);
  });

  test('a pill is one line, about one text line tall (20 to 24 px)' + tag, () => {
    for (const [id, p] of Object.entries(r().pills)) {
      assert.ok(p.height >= 20 && p.height <= 24, `the ${id} pill is ${p.height} px tall`);
      assert.equal(p.cws, 'nowrap', `the ${id} pill's name may wrap (${p.cws})`);
      assert.ok(p.cheight <= 20, `the ${id} pill's name is ${p.cheight} px tall: more than one line`);
    }
    const { short, long } = r().pills;
    assert.equal(long.height, short.height, 'a long name makes its pill taller than a short one');
  });

  test('a name that does not fit ends in "…" (a property, a base cell)' + tag, () => {
    const { pills } = r();
    for (const id of ['long', 'cell']) assert.equal(pills[id].overflow, 'ellipsis', `the ${id} pill's cut name ends in ${pills[id].overflow}`);
  });

  /* Layout needs Obsidian's own flex rows: without app.css the fixture is not a
     properties box, so the geometry is measured behind the host only. */
  if (!host) return;

  test('a long name is cut with "…" and its pill stays inside the row' + tag, () => {
    const { box, pills } = r();
    assert.ok(pills.long.cut, 'the long name is not cut: the fixture no longer tests the ellipsis');
    assert.ok(pills.long.right <= box.right + 0.5, `the long pill runs ${pills.long.right - box.right} px past its row`);
    for (const id of ['short', 'next', 'tag']) assert.ok(!pills[id].cut, `the short name of the ${id} pill is cut`);
  });

  test('several pills wrap as whole chips to the next line' + tag, () => {
    const { short, long, next } = r().pills;
    assert.ok(long.top >= short.bottom, 'the long pill shares a line with the first one it cannot fit beside');
    assert.ok(next.top >= long.bottom || next.left >= long.right, 'the third pill overlaps the long one');
  });
}

const hosts = hostBuilds();
for (const room of ['theme-dark', 'theme-light']) {
  suite(room, null);
  for (const host of hosts) suite(room, host);
}
if (hosts.length === 0) {
  test('the pill gate, behind Obsidian\'s own app.css', {
    skip: 'no Obsidian install found on this machine, so the pills were NOT measured against app.css. '
      + 'Point OBSIDIAN_ASAR at an obsidian.asar to run this pass.',
  }, () => {});
}
