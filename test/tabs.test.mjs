/* THE TAB GATE: the tab strip is a calm row of tabs, the INKLINER way (2.3.6).
 *
 * Tom, 3 Dec 2026, with a screenshot of the tab strip with about fifteen tabs
 * open: "fix tab design using INKLINER Raycast design". The active tab was a
 * pill with a ring, taller than the strip; every title was squeezed to "P..";
 * a vertical bar stood between tabs; the X was big and always there. app.css
 * lets a root tab shrink to 0 and clips the strip, so it never scrolls.
 *
 * What holds now, measured in a real engine, both rooms, both looks, with the
 * theme alone and behind every Obsidian app.css this machine has:
 * - the active tab is lifted by an opaque fill, the 8 px row corner, no ring,
 *   no outline, inside the strip's height; inactive tabs are plain, dim text,
 *   no separator bars;
 * - the X is small (a 14 px glyph in a 20 px key) and faint, on the active
 *   tab only when nothing is hovered; the icon is 14 px and faint; a pinned
 *   tab's pin is faint, not the marker;
 * - a tab keeps at least 118 px (a title about 7 characters), the strip
 *   scrolls instead; the active tab keeps its place in the strip, never
 *   pinned (sticky) over a neighbour, as 2.3.6 did;
 * - a cut title fades instead of ending in "...";
 * - "+" and the tab list are 28 px quiet icon buttons;
 * - stacked tabs: no ring on the active spine, faint icons.
 * THEME_CSS=<path> renders another build: 2.3.5 fails here, and 2.3.6 fails
 * the no-pinning check.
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

const TITLES = ['Projects', 'Project Phoenix brief', 'Weekly review', 'Paco', 'Product roadmap', 'Pricing page',
  'Podcast notes', 'Planner', 'Goals 2027', 'Reading queue', 'Henrik Berg', 'Q4 board deck', 'Graph view',
  'Website relaunch', 'Inbox'];
const ACTIVE = 12; /* past the right edge of a 900 px window when the strip is scrolled to its start */
/* (2.3.7: the active tab is never held in view; ICOR Interface scrolls it there) */

const svg = (cls) => `<svg class="svg-icon ${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6 6 18M6 6l12 12"></path></svg>`;

/* Obsidian's own DOM for a tab header (app.js, WorkspaceTabs / WorkspaceLeaf) */
function tab(i, title, active, stacked = false) {
  const type = i === 12 ? 'graph' : 'markdown';
  const pinned = i === 3;
  return `<div class="workspace-tab-header tappable${active ? ' is-active mod-active' : ''}" draggable="true" aria-label="${title}" data-type="${type}" id="${stacked ? 's' : 't'}${i}">
    <div class="workspace-tab-header-inner">
      <div class="workspace-tab-header-inner-icon">${svg(type === 'graph' ? 'lucide-git-fork' : 'lucide-file')}</div>
      <div class="workspace-tab-header-inner-title">${title}</div>
      <div class="workspace-tab-header-status-container">${pinned ? `<div class="workspace-tab-header-status-icon mod-pinned" aria-label="Unpin">${svg('lucide-pin')}</div>` : ''}</div>
      <div class="workspace-tab-header-inner-close-button" aria-label="Close">${svg('lucide-x')}</div>
    </div>
  </div>`;
}

function fixture(room, look, host) {
  const tabs = TITLES.map((t, i) => tab(i, t, i === ACTIVE)).join('');
  const stacked = TITLES.slice(0, 4).map((t, i) => tab(i, t, i === 1, true)
    + `<div class="workspace-leaf${i === 1 ? '' : ' is-hidden'}"><div class="workspace-leaf-content"></div></div>`).join('');
  return `<!doctype html><html><head><style>
  * { box-sizing: border-box; }
  body { margin: 0; width: 900px; height: 900px; }
  </style>
  <style>${host ? host.css : ''}</style>
  <style>${themeCss}</style></head>
  <body class="${room} ${look === 'gradient' ? 'inkline-gradient' : ''} is-focused mod-macos is-frameless obsidian-app">
  <div class="workspace" style="height: 300px; width: 900px; display: block">
    <div class="workspace-split mod-vertical mod-root" style="width: 900px; height: 140px">
      <div class="workspace-tabs mod-top mod-active" id="strip">
        <div class="workspace-tab-header-container" id="bar">
          <div class="workspace-tab-header-container-inner" id="inner">${tabs}</div>
          <div class="workspace-tab-header-new-tab"><span class="clickable-icon" aria-label="New tab" id="plus">${svg('lucide-plus')}</span></div>
          <div class="workspace-tab-header-spacer"></div>
          <div class="workspace-tab-header-tab-list"><span class="clickable-icon" aria-label="Tab list" id="list">${svg('lucide-chevron-down')}</span></div>
        </div>
        <div class="workspace-tab-container"><div class="workspace-leaf"><div class="workspace-leaf-content"></div></div></div>
      </div>
    </div>
    <div class="workspace-split mod-vertical mod-root" style="width: 900px; height: 140px">
      <div class="workspace-tabs mod-stacked">
        <div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner"></div></div>
        <div class="workspace-tab-container">${stacked}</div>
      </div>
    </div>
  </div>
  <div id="probe-dim" style="color: var(--ink-paper-dim)"></div>
  <div id="probe-faint" style="color: var(--ink-paper-faint)"></div>
  <div id="probe-paper" style="color: var(--ink-paper)"></div>

  <pre id="out"></pre>
  <script>
  const q = (s) => document.querySelector(s);
  const cs = (el, p) => getComputedStyle(el, p);
  const rect = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
  const inner = q('#inner');
  inner.scrollLeft = 0;
  const one = (el) => {
    const i = el.querySelector('.workspace-tab-header-inner'), t = el.querySelector('.workspace-tab-header-inner-title');
    const x = el.querySelector('.workspace-tab-header-inner-close-button'), ic = el.querySelector('.workspace-tab-header-inner-icon');
    const pin = el.querySelector('.workspace-tab-header-status-icon');
    const s = cs(el), si = cs(i), st = cs(t), sx = cs(x), sic = cs(ic);
    return {
      id: el.id, active: el.classList.contains('is-active'), rect: rect(el),
      radius: s.borderTopLeftRadius, bg: s.backgroundColor, shadow: s.boxShadow, outline: s.outlineStyle, position: s.position,
      innerShadow: si.boxShadow, innerBg: si.backgroundColor, innerBorder: si.borderTopWidth,
      bar: { display: cs(i, '::after').display, width: cs(i, '::after').width, bg: cs(i, '::after').backgroundColor },
      curves: [cs(el, '::before').display, cs(el, '::after').display],
      title: { color: st.color, overflow: st.textOverflow, mask: st.webkitMaskImage || st.maskImage, width: t.getBoundingClientRect().width },
      close: { display: sx.display, width: x.getBoundingClientRect().width, icon: sx.getPropertyValue('--icon-size').trim(), color: sx.color },
      icon: { display: sic.display, size: sic.getPropertyValue('--icon-size').trim(), color: sic.color },
      pin: pin ? { color: cs(pin).color } : null,
    };
  };
  const tabs = [...document.querySelectorAll('#inner > .workspace-tab-header')].map(one);
  const stacked = [...document.querySelectorAll('.mod-stacked .workspace-tab-header')].map(one);
  const btn = (el) => ({ width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height, radius: cs(el).borderTopLeftRadius, color: cs(el).color, bg: cs(el).backgroundColor });
  const bar = q('#bar');
  document.getElementById('out').textContent = JSON.stringify({
    bar: { ...rect(bar), border: parseFloat(cs(bar).borderBottomWidth) || 0 },
    inner: { ...rect(inner), overflowX: cs(inner).overflowX, scrolls: inner.scrollWidth > inner.clientWidth + 1 },
    tabs, stacked, plus: btn(q('#plus')), list: btn(q('#list')),
    dim: cs(q('#probe-dim')).color, faint: cs(q('#probe-faint')).color, paper: cs(q('#probe-paper')).color,
    marker: cs(document.body).getPropertyValue('--text-accent').trim(),
  });
  </script></body></html>`;
}

const dir = mkdtempSync(join(tmpdir(), 'inkline-tabs-'));
let shot = 0;
const cache = new Map();

function render(room, look, host) {
  const key = `${room}|${look}|${host ? host.version : ''}`;
  if (cache.has(key)) return cache.get(key);
  const file = join(dir, `t${shot++}.html`);
  writeFileSync(file, fixture(room, look, host));
  let dom;
  try {
    dom = dumpDom(file, ['--hide-scrollbars', '--window-size=900,900']);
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
const opaque = (c) => /^rgb\(/.test(c) || /^color\(srgb [\d.]+ [\d.]+ [\d.]+\)$/.test(c)
  || /^rgba\([^)]*,\s*1\)$/.test(c) || /^color\([^)]*\/ 1\)$/.test(c);
const noShadow = (s) => s === 'none';

function suite(room, look, host) {
  const tag = ` [${room === 'theme-dark' ? 'ink' : 'paper'}, ${look}, ${host ? `behind app.css ${host.version}` : 'theme alone'}]`;
  const r = () => render(room, look, host);
  const active = () => r().tabs.find((t) => t.active);
  const rest = () => r().tabs.filter((t) => !t.active);

  test('the active tab is lifted by an opaque fill on the 8 px row corner: no ring, no outline' + tag, () => {
    const a = active();
    assert.ok(!['sticky', 'absolute', 'fixed'].includes(a.position),
      `the active tab is position: ${a.position}; pinned, it covers the tab beside it (2.3.6)`);
    assert.equal(a.radius, '8px', `the active tab has a ${a.radius} corner`);
    assert.ok(opaque(a.bg), `the active tab's fill is not an opaque lift (${a.bg})`);
    assert.ok(noShadow(a.shadow), `the active tab draws a ring or shadow: ${a.shadow}`);
    assert.ok(noShadow(a.innerShadow), `the active tab's inner box draws a ring: ${a.innerShadow}`);
    assert.equal(a.innerBorder, '0px', `the active tab's inner box has a ${a.innerBorder} border`);
    assert.ok(clear(a.innerBg), `a second fill on the active tab's inner box (${a.innerBg})`);
    assert.notEqual(a.outline, 'solid', 'the active tab has an outline');
    assert.equal(a.title.color, r().paper, `the active title is ${a.title.color}, not the room's text`);
  });

  test('inactive tabs are plain dim text: no fill, no ring, no separator bar, no curves' + tag, () => {
    for (const t of rest()) {
      assert.ok(clear(t.bg), `${t.id}: a fill (${t.bg})`);
      assert.ok(noShadow(t.shadow), `${t.id}: a ring (${t.shadow})`);
      assert.ok(t.bar.display === 'none' || parseFloat(t.bar.width) === 0 || clear(t.bar.bg), `${t.id}: a separator bar after it`);
      assert.deepEqual(t.curves, ['none', 'none'], `${t.id}: the capsule curves are drawn`);
      assert.equal(t.title.color, r().dim, `${t.id}: its title is ${t.title.color}, not the dim ink`);
    }
  });

  test('the X is small and faint, on the active tab only when nothing is hovered' + tag, () => {
    const a = active();
    assert.notEqual(a.close.display, 'none', 'the active tab has no X');
    assert.equal(a.close.icon, '14px', `the X glyph is ${a.close.icon}`);
    assert.equal(a.close.color, r().faint, `the X is ${a.close.color}, not the faint ink`);
    if (host) {
      assert.ok(a.close.width <= 20.5, `the X takes ${a.close.width} px`);
      for (const t of rest()) assert.equal(t.close.display, 'none', `${t.id}: an X on a tab that is neither active nor hovered`);
    }
  });

  test('the icon is 14 px in the faint ink, on the active tab too; a pin is faint, never the marker' + tag, () => {
    for (const t of r().tabs) {
      assert.equal(t.icon.size, '14px', `${t.id}: a ${t.icon.size} icon`);
      assert.equal(t.icon.color, r().faint, `${t.id}: its icon is ${t.icon.color}`);
      if (t.pin) assert.equal(t.pin.color, r().faint, `${t.id}: its pin is ${t.pin.color}`);
    }
  });

  test('a cut title fades out, never "..."' + tag, () => {
    for (const t of r().tabs) {
      assert.equal(t.title.overflow, 'clip', `${t.id}: the title ends in ${t.title.overflow}`);
      assert.match(t.title.mask || '', /linear-gradient/, `${t.id}: no fade on the title`);
    }
  });

  test('"+" and the tab list are 28 px quiet icon buttons' + tag, () => {
    for (const k of ['plus', 'list']) {
      const b = r()[k];
      assert.equal(b.radius, '8px', `${k}: a ${b.radius} corner`);
      assert.equal(b.color, r().faint, `${k}: ${b.color}, not the faint ink`);
      assert.ok(clear(b.bg), `${k}: a fill at rest (${b.bg})`);
      if (host) assert.ok(Math.round(b.width) === 28 && Math.round(b.height) === 28, `${k}: ${b.width} x ${b.height}`);
    }
  });

  test('stacked tabs: no ring on the active spine, faint icons' + tag, () => {
    for (const t of r().stacked) {
      assert.ok(noShadow(t.innerShadow), `${t.id}: a ring on the spine (${t.innerShadow})`);
      assert.equal(t.icon.color, r().faint, `${t.id}: its icon is ${t.icon.color}`);
    }
  });

  /* Layout needs Obsidian's own flex strip: without app.css the fixture is not
     a tab strip, so the geometry is measured behind the host only. */
  if (!host) return;

  test('every tab sits inside the strip, the active one no taller than the rest' + tag, () => {
    const { bar, tabs } = r();
    const a = active();
    for (const t of tabs) {
      assert.ok(t.rect.top >= bar.top - 0.5 && t.rect.bottom <= bar.bottom - bar.border + 0.5,
        `${t.id}: runs ${Math.max(bar.top - t.rect.top, t.rect.bottom - bar.bottom + bar.border).toFixed(1)} px outside the strip`);
      assert.ok(Math.abs(t.rect.height - a.rect.height) < 0.5, `${t.id} is ${t.rect.height} px, the active tab ${a.rect.height} px`);
    }
    assert.ok(a.rect.height <= 32, `the active tab is ${a.rect.height} px tall`);
  });

  test('fifteen tabs keep a readable width and the strip scrolls instead of squeezing' + tag, () => {
    const { inner, tabs } = r();
    for (const t of tabs) assert.ok(t.rect.width >= 118, `${t.id} is squeezed to ${t.rect.width} px`);
    assert.ok(active().title.width >= 48, `the active title has ${active().title.width} px (about 7 characters needs 48)`);
    assert.ok(['auto', 'scroll'].includes(inner.overflowX), `the strip does not scroll (overflow-x: ${inner.overflowX})`);
    assert.ok(inner.scrolls, 'fifteen tabs fit: the fixture no longer tests the scroll');
  });

  test('no tab sits on top of another, the active one included' + tag, () => {
    const { tabs } = r();
    for (let i = 1; i < tabs.length; i++) {
      assert.ok(tabs[i].rect.left >= tabs[i - 1].rect.right - 0.5,
        `${tabs[i].id} overlaps ${tabs[i - 1].id} by ${(tabs[i - 1].rect.right - tabs[i].rect.left).toFixed(1)} px`);
    }
  });

}

const hosts = hostBuilds();
for (const room of ['theme-dark', 'theme-light']) {
  for (const look of ['flat', 'gradient']) {
    suite(room, look, null);
    for (const host of hosts) suite(room, look, host);
  }
}
if (hosts.length === 0) {
  test('the tab gate, behind Obsidian\'s own app.css', {
    skip: 'no Obsidian install found on this machine, so the strip was NOT measured against app.css. '
      + 'Point OBSIDIAN_ASAR at an obsidian.asar to run this pass.',
  }, () => {});
}
