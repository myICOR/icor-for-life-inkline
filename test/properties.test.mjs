/* THE PROPERTIES GATE: the properties block is a plain section, folded to one
 * quiet row, never a card in a card (2.3.5).
 *
 * Tom, 3 Dec 2026, with a screenshot of a hover preview card in Focus: "preview
 * cards, the properties collapse is broken UI". In the Gradient look the folded
 * properties were a glass box with the 18 px glass corner and 2 px of padding,
 * so a capsule; Obsidian's chevron hung over its left edge (app.css puts it at
 * inset-inline-start: -22px, position: absolute); and inside the preview, a
 * card already, it was a card in a card. INKLINER and Raycast's detail view:
 * one small header with the chevron inline before the word, labelled rows on
 * hairlines, folded to that one header row.
 *
 * Measured in a real engine, both rooms, both looks, in a note (reading and
 * editing view), in an embed and in a hover preview, with the theme alone and
 * behind every Obsidian app.css this machine has. THEME_CSS=<path> renders
 * another build: 2.3.4 fails here (an 18 px glass capsule folded, the chevron
 * absolute at -22 px behind app.css, glass inside the preview).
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

/* ICOR for Life - Interface's own rule for the count (its styles.css, folding
   option on): the plugin's contract with the theme, so the gate can prove the
   theme moves that one count rather than drawing a second. */
const PLUGIN_CSS = `
body.icor-props-folding .metadata-container.is-collapsed { cursor: pointer; }
body.icor-props-folding .metadata-properties-heading { flex: 1 1 auto; cursor: pointer; }
body.icor-props-folding .metadata-container.is-collapsed .metadata-properties-heading[data-icor-count]:not([data-icor-count=""])::after {
  content: attr(data-icor-count); margin-left: auto; padding-left: 12px;
  font-variant-numeric: tabular-nums; color: var(--ik-text-2, var(--text-muted));
}`;

/* Obsidian's own DOM for the block (app.js, MetadataEditor): the container,
   the heading with the fold and the title, the content. Folded, Obsidian puts
   is-collapsed on all three and hides the content. */
function block(id, folded) {
  const c = folded ? ' is-collapsed' : '';
  return `
    <div class="metadata-container${c}" id="${id}" tabindex="-1" data-property-count="2">
      <div class="metadata-properties-heading${c}" tabindex="0"${folded ? ' data-icor-count="2"' : ''}>
        <div class="collapse-indicator collapse-icon${c}"><svg class="svg-icon right-triangle" viewBox="0 0 24 24" width="24" height="24"><path d="M3 8L12 17L21 8"></path></svg></div>
        <div class="metadata-properties-title">Properties</div>
      </div>
      <div class="metadata-content"${folded ? ' style="display: none"' : ''}><div class="metadata-properties">
        <div class="metadata-property" data-property-key="type"><div class="metadata-property-key"><input class="metadata-property-key-input" value="type"></div><div class="metadata-property-value"><div class="metadata-input-longtext">note</div></div></div>
        <div class="metadata-property" data-property-key="status"><div class="metadata-property-key"><input class="metadata-property-key-input" value="status"></div><div class="metadata-property-value"><div class="metadata-input-longtext">active</div></div></div>
      </div></div>
    </div>`;
}

const reading = (inner) => `<div class="markdown-reading-view"><div class="markdown-preview-view markdown-rendered show-properties">${inner}</div></div>`;
const editing = (inner) => `<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview show-properties"><div class="cm-editor"><div class="cm-scroller"><div class="cm-sizer">${inner}</div></div></div></div>`;
const embedded = (inner) => `<div class="internal-embed markdown-embed is-loaded"><div class="markdown-embed-content">${reading(inner)}</div></div>`;

/* where a block sits, and whether it sits inside a card already. app.css hides
   properties in an .inline-embed (a transclusion), so the embed here is a bare
   .markdown-embed, the shape a plugin's preview card uses. */
const PLACES = {
  'note, reading view': { card: false, wrap: (b) => reading(b) },
  'note, editing view': { card: false, wrap: (b) => editing(b) },
  'embed in a note': { card: true, wrap: (b) => reading(`<p>text</p>${embedded(b)}`) },
  'hover preview': {
    card: true,
    wrap: (b) => `<div class="popover hover-popover" style="position: static; width: 460px"><div class="markdown-embed is-loaded"><div class="markdown-embed-content">${reading(b)}</div></div></div>`,
  },
};

function fixture(room, look, host) {
  let html = '', n = 0;
  const ids = [];
  for (const [place, { card, wrap }] of Object.entries(PLACES)) {
    for (const folded of [true, false]) {
      const id = `b${n++}`;
      ids.push({ id, place, card, folded });
      html += `<div class="workspace-leaf-content" style="width: 520px; margin: 24px"><div class="view-content">${wrap(block(id, folded))}</div></div>`;
    }
  }
  return `<!doctype html><html><head><style>
  * { box-sizing: border-box; }
  body { margin: 0; width: 900px; }
  </style>
  <style>${host ? host.css : ''}</style>
  <style>${themeCss}</style>
  <style>${PLUGIN_CSS}</style></head>
  <body class="${room} ${look === 'gradient' ? 'inkline-gradient' : ''} icor-props-folding mod-macos is-frameless obsidian-app">
  ${html}
  <pre id="out"></pre>
  <script>
  const ids = ${JSON.stringify(ids)};
  const px = (v) => parseFloat(v) || 0;
  const clear = (c) => c === 'transparent' || /rgba\\([^)]*,\\s*0\\)$/.test(c);
  const out = ids.map(({ id, place, card, folded }) => {
    const box = document.getElementById(id);
    const head = box.querySelector('.metadata-properties-heading');
    const fold = head.querySelector('.collapse-indicator');
    const svg = fold.querySelector('svg');
    const title = head.querySelector('.metadata-properties-title');
    const bs = getComputedStyle(box), hs = getComputedStyle(head), fs = getComputedStyle(fold), ss = getComputedStyle(svg);
    const after = getComputedStyle(head, '::after'), before = getComputedStyle(head, '::before');
    const r = box.getBoundingClientRect(), h = head.getBoundingClientRect(), f = fold.getBoundingClientRect(), t = title.getBoundingClientRect();
    const edge = ['Top', 'Right', 'Bottom', 'Left'].some((s) => px(bs['border' + s + 'Width']) > 0 && !clear(bs['border' + s + 'Color']));
    return {
      id, place, card, folded,
      box: { height: r.height, radius: bs.borderTopLeftRadius, bg: bs.backgroundColor, edge, shadow: bs.boxShadow,
        bottom: px(bs.borderBottomWidth) > 0 && !clear(bs.borderBottomColor) },
      head: { left: h.left, radius: hs.borderTopLeftRadius, before: before.content, display: hs.display },
      fold: { position: fs.position, left: fs.left, ml: fs.marginLeft, inset: fs.insetInlineStart,
        x: f.left, right: f.right, top: f.top, bottom: f.bottom, opacity: fs.opacity },
      svg: { width: svg.getBoundingClientRect().width, transform: ss.transform, duration: ss.transitionDuration },
      title: { left: t.left, top: t.top, bottom: t.bottom },
      count: { content: after.content, ml: after.marginLeft },
    };
  });
  document.getElementById('out').textContent = JSON.stringify(out);
  </script></body></html>`;
}

const dir = mkdtempSync(join(tmpdir(), 'inkline-properties-'));
let shot = 0;
const cache = new Map();

function render(room, look, host) {
  const key = `${room}|${look}|${host ? host.version : ''}`;
  if (cache.has(key)) return cache.get(key);
  const file = join(dir, `p${shot++}.html`);
  writeFileSync(file, fixture(room, look, host));
  let dom;
  try {
    dom = dumpDom(file, ['--hide-scrollbars']);
  } catch (e) {
    assert.fail(`could not run Chrome at ${CHROME}; this gate measures layout and `
      + `fails rather than skipping. Set CHROME_BIN. Underlying error: ${e && e.message}`);
  }
  const m = dom.match(/<pre id="out">([^<]*)<\/pre>/);
  assert.ok(m && m[1], 'the fixture produced no measurement; the page script did not run');
  const parsed = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
  cache.set(key, parsed);
  return parsed;
}

const clear = (c) => c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);

function suite(room, look, host) {
  const tag = ` [${room === 'theme-dark' ? 'ink' : 'paper'}, ${look}, ${host ? `behind app.css ${host.version}` : 'theme alone'}]`;
  const r = () => render(room, look, host);
  const where = (b) => `${b.place}, ${b.folded ? 'folded' : 'open'}`;

  test('folded, the block is one quiet row: no pill, no box' + tag, () => {
    for (const b of r().filter((x) => x.folded)) {
      const rad = parseFloat(b.box.radius) || 0;
      assert.ok(rad < b.box.height / 2 && rad <= 14, `${where(b)}: a ${b.box.radius} corner on a ${b.box.height} px row is a pill`);
      assert.ok(clear(b.box.bg), `${where(b)}: a fill (${b.box.bg})`);
      assert.ok(!b.box.edge, `${where(b)}: a border`);
      assert.equal(b.box.shadow, 'none', `${where(b)}: a shadow`);
      assert.ok(b.box.height <= 34, `${where(b)}: the folded row is ${b.box.height} px tall`);
    }
  });

  test('the chevron sits inside the header row, in the flow, before the word' + tag, () => {
    for (const b of r()) {
      assert.ok(!['absolute', 'fixed'].includes(b.fold.position), `${where(b)}: the chevron is position: ${b.fold.position}`);
      assert.ok(parseFloat(b.fold.ml) >= 0, `${where(b)}: the chevron has a ${b.fold.ml} margin`);
      assert.ok(b.fold.left === 'auto' || parseFloat(b.fold.left) >= 0, `${where(b)}: the chevron is offset left: ${b.fold.left}`);
      assert.ok(b.fold.x >= b.head.left - 0.5, `${where(b)}: the chevron starts ${b.head.left - b.fold.x} px outside the row`);
      assert.ok(b.fold.right <= b.title.left + 0.5, `${where(b)}: the chevron runs onto the word`);
      assert.ok(b.fold.bottom > b.title.top && b.fold.top < b.title.bottom, `${where(b)}: the chevron is not on the word's line`);
      assert.equal(b.fold.opacity, '1', `${where(b)}: the chevron is hidden (opacity ${b.fold.opacity})`);
      assert.equal(Math.round(b.svg.width), 14, `${where(b)}: a ${b.svg.width} px chevron`);
      assert.ok(/0\.16s/.test(b.svg.duration), `${where(b)}: the chevron turns in ${b.svg.duration}`);
    }
  });

  test('the chevron points right folded and turns 90 degrees open' + tag, () => {
    for (const b of r()) {
      if (b.folded) assert.match(b.svg.transform, /^matrix\((-?0|[-\de.]+), -1, 1, (-?0|[-\de.]+), 0, 0\)$/, `${where(b)}: folded chevron ${b.svg.transform}`);
      else assert.equal(b.svg.transform, 'none', `${where(b)}: open chevron ${b.svg.transform}`);
    }
  });

  test('the header row: the 8 px row corner, no app.css box or ring on ::before' + tag, () => {
    for (const b of r()) {
      assert.equal(b.head.radius, '8px', `${where(b)}: header corner ${b.head.radius}`);
      assert.equal(b.head.before, 'none', `${where(b)}: the header still draws a ::before (${b.head.before})`);
    }
  });

  test('folded, the count follows the word quietly, drawn once: "Properties · 2"' + tag, () => {
    for (const b of r().filter((x) => x.folded)) {
      assert.match(b.count.content, /·/, `${where(b)}: the count has no "·" (${b.count.content})`);
      assert.match(b.count.content, /attr\(data-icor-count\)|2/, `${where(b)}: the count is not ICOR Interface's attribute (${b.count.content})`);
      assert.equal(b.count.ml, '0px', `${where(b)}: the count is pushed away from the word (margin ${b.count.ml})`);
    }
  });

  test('inside a preview card or an embed: no glass, no shadow, no corner, never a card in a card' + tag, () => {
    for (const b of r().filter((x) => x.card)) {
      assert.ok(clear(b.box.bg), `${where(b)}: glass fill ${b.box.bg}`);
      assert.equal(b.box.shadow, 'none', `${where(b)}: a shadow`);
      assert.equal(b.box.radius, '0px', `${where(b)}: a ${b.box.radius} corner`);
      if (!b.folded) assert.ok(b.box.bottom, `${where(b)}: the open rows lost their hairline`);
    }
  });

  if (look === 'gradient') {
    test('open in a note, the Gradient card has a card\'s 14 px corner, not the glass radius' + tag, () => {
      for (const b of r().filter((x) => !x.card && !x.folded)) assert.equal(b.box.radius, '14px', `${where(b)}: a ${b.box.radius} corner`);
    });
  }
}

const hosts = hostBuilds();
for (const room of ['theme-dark', 'theme-light']) {
  for (const look of ['flat', 'gradient']) {
    suite(room, look, null);
    for (const host of hosts) suite(room, look, host);
  }
}
if (hosts.length === 0) {
  test('the properties gate, behind Obsidian\'s own app.css', {
    skip: 'no Obsidian install found on this machine, so the chevron was NOT measured against app.css. '
      + 'Point OBSIDIAN_ASAR at an obsidian.asar to run this pass.',
  }, () => {});
}
