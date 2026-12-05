/* THE INKLINERL GATE: the dense app layer (2.4.0, src/88-inklinerl.css).
 *
 * Tom, 4 Dec 2026, after the Linear study mockups: "update all the plugins
 * and theme ... with this final design". inkline-design DESIGN.md §51. This
 * gate renders Obsidian's own DOM for each surface (read off the app,
 * 1.15.1), in both rooms, with the theme alone and behind every app.css this
 * machine has, and measures:
 *
 * - menus: 4 px inset, 32 px items, a 16 px icon in text-2, the small float,
 *   Delete (.is-warning) in the text colour (never red, never the marker),
 *   the submenu's chevron in the faint ink, a <kbd> in an item drawn bare;
 *   44 px items on touch;
 * - the command palette: 32 px rows (also the two-line .mod-complex kind),
 *   the plugin (.suggestion-prefix) after the command's name as meta with no
 *   ": ", keys bare; the quick switcher's title stays one run of text (a flex
 *   title spaced every highlighted letter apart, caught in the app); 44 px
 *   rows on touch;
 * - notices: bottom right, at most 360 px, the room's raised surface, the
 *   small float, the action (Undo) in the text colour;
 * - linked mentions: a mention is a row of text-2 with no border and no card
 *   ground;
 * - checkboxes: 16 px; a ticked task box is a soft fill, not a solid square;
 * - the tab strip shows a note's icon;
 * - nothing here wears the marker.
 * THEME_CSS=<path> renders another build: 2.3.8 fails here.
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
const dir = mkdtempSync(join(tmpdir(), 'inkline-inklinerl-'));

const TEXT = { 'theme-dark': [246, 243, 236], 'theme-light': [9, 10, 12] };
const DIM = { 'theme-dark': [169, 164, 151], 'theme-light': [87, 83, 74] };  // 2.10.0: paper text-2 darker (5.9:1 on a row's fill)
const icon = '<svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16v16H4z"></path></svg>';
const item = (title, extra = '', cls = '') => `<div class="menu-item tappable ${cls}"><div class="menu-item-icon">${icon}</div><div class="menu-item-title">${title}</div>${extra}</div>`;

function fixture(room, host, mobile, phone) {
  return `<!doctype html><html><head><style>
  * { box-sizing: border-box; }
  body { margin: 0; width: ${phone ? 390 : 1200}px; height: ${phone ? 844 : 900}px; }
  </style>
  <style>${host ? host.css : ''}</style>
  <style>${themeCss}</style></head>
  <body class="${room} mod-macos is-frameless obsidian-app is-focused${phone ? ' is-mobile is-phone' : mobile ? ' is-mobile is-tablet' : ''}">
  <div class="workspace"><div class="workspace-split mod-vertical mod-root"><div class="workspace-tabs mod-top"><div class="workspace-tab-header-container"><div class="workspace-tab-header-container-inner">
    <div class="workspace-tab-header tappable is-active mod-active" data-type="markdown"><div class="workspace-tab-header-inner"><div class="workspace-tab-header-inner-icon" id="tab-icon">${icon}</div><div class="workspace-tab-header-inner-title">Garden Shed</div></div></div>
  </div></div></div></div></div>

  <div class="menu" id="menu" style="left: 40px; top: 40px"><div class="menu-scroll">
    <div class="menu-group">${item('Open in new tab', '<kbd id="menu-kbd">⌘↵</kbd>')}${item('Duplicate')}</div>
    <div class="menu-separator"></div>
    <div class="menu-group"><div class="menu-item tappable has-submenu selected" id="menu-sub"><div class="menu-item-icon">${icon}</div><div class="menu-item-title">Copy path</div><div class="menu-item-icon mod-submenu" id="menu-chev">${icon}</div></div></div>
    <div class="menu-separator"></div>
    <div class="menu-group"><div class="menu-item tappable" data-section="danger" id="menu-rename"><div class="menu-item-icon" id="menu-icon">${icon}</div><div class="menu-item-title">Rename...</div></div>
      <div class="menu-item tappable is-warning" data-section="danger" id="menu-delete"><div class="menu-item-icon" id="menu-delete-icon">${icon}</div><div class="menu-item-title">Delete</div></div></div>
  </div></div>

  <div class="modal-container"><div class="prompt" id="prompt" style="position: fixed; left: 400px; top: 60px">
    <div class="prompt-input-container"><input class="prompt-input" type="text" value="new"></div>
    <div class="prompt-instructions" id="foot"><div class="prompt-instruction"><span class="prompt-instruction-command">↵</span><span>to run</span></div></div>
    <div class="prompt-results">
      <div class="suggestion-item mod-complex is-selected" id="cmd-row"><div class="suggestion-content"><div class="suggestion-title" id="cmd-title"><span class="suggestion-prefix" id="cmd-prefix">ICOR Objects</span><span id="cmd-name"><span class="suggestion-highlight">New</span> object</span></div></div><div class="suggestion-aux"><kbd class="suggestion-hotkey" id="cmd-key">⌘ N</kbd></div></div>
      <div class="suggestion-item mod-complex" id="file-row"><div class="suggestion-content"><div class="suggestion-title" id="file-title">04 Notes/Garden <span class="suggestion-highlight">Shed</span> plan</div></div><div class="suggestion-aux"></div></div>
      <div class="suggestion-item mod-complex" id="alias-row"><div class="suggestion-content"><div class="suggestion-title">Paint the <span class="suggestion-highlight">shed</span> door</div><div class="suggestion-note" id="alias-note">07 Planner/Manual/Paint the shed door</div></div><div class="suggestion-aux"></div></div>
    </div>
  </div></div>

  <div class="notice-container" id="notices"><div class="notice" id="notice"><div class="notice-message">Task added to Today</div><div class="notice-button-container"><div class="notice-cta" id="notice-cta">Undo</div></div></div></div>

  <div class="markdown-reading-view" style="position: absolute; top: 120px; left: 20px; width: 600px"><div class="markdown-preview-view markdown-rendered">
    <ul class="contains-task-list"><li class="task-list-item is-checked" data-task="x"><input type="checkbox" class="task-list-item-checkbox" id="done" checked>Measure the shed</li>
    <li class="task-list-item"><input type="checkbox" class="task-list-item-checkbox" id="todo">Paint the door</li></ul>
    <div class="embedded-backlinks"><div class="backlink-pane"><div class="tree-item-self is-clickable" id="bl-head"><div class="tree-item-inner">Linked mentions</div><div class="tree-item-flair-outer"><span class="tree-item-flair">3</span></div></div>
      <div class="search-result-container"><div class="search-results-children"><div class="tree-item search-result">
        <div class="tree-item-self search-result-file-title is-clickable" id="bl-file"><div class="tree-item-icon collapse-icon">${icon}</div><div class="tree-item-inner">The dock</div></div>
        <div class="search-result-file-matches"><div class="search-result-file-match tappable" id="bl-match"><span>Cabin dock rebuild is done.</span></div></div>
      </div></div></div></div></div>
  </div></div>
  <pre id="out"></pre>
  <script>
  const q = (s) => document.querySelector(s);
  const cs = (s, p) => getComputedStyle(q(s), p);
  const box = (s) => q(s).getBoundingClientRect();
  document.fonts.ready.then(() => {
    document.querySelectorAll('*').forEach((el) => el.getAnimations && el.getAnimations().forEach((a) => a.finish()));
    const c = cs('#notices');
    document.getElementById('out').textContent = JSON.stringify({
      menu: { pad: cs('#menu').paddingTop, shadow: cs('#menu').boxShadow, item: box('#menu-rename').height, icon: cs('#menu-icon').color, iconSize: box('#menu-icon svg').width,
        del: cs('#menu-delete').color, delIcon: cs('#menu-delete-icon').color, sel: cs('#menu-sub').backgroundColor, chev: cs('#menu-chev').color,
        kbdBg: cs('#menu-kbd').backgroundColor, kbdShadow: cs('#menu-kbd').boxShadow, kbdColor: cs('#menu-kbd').color },
      cmd: { row: box('#cmd-row').height, fileRow: box('#file-row').height, prefixX: box('#cmd-prefix').left, nameX: box('#cmd-name').left,
        prefixAfter: cs('#cmd-prefix', '::after').content, prefixColor: cs('#cmd-prefix').color, prefixSize: cs('#cmd-prefix').fontSize,
        keyBg: cs('#cmd-key').backgroundColor, keyShadow: cs('#cmd-key').boxShadow, keyColor: cs('#cmd-key').color,
        fileTitleDisplay: cs('#file-title').display, aliasRow: box('#alias-row').height, noteTop: box('#alias-note').top, rowTop: box('#alias-row').top },
      notice: { right: innerWidth - box('#notice').right, bottom: innerHeight - box('#notice').bottom, width: box('#notice').width, maxWidth: cs('#notice').maxWidth,
        bg: cs('#notice').backgroundColor, shadow: cs('#notice').boxShadow, cta: cs('#notice-cta').color, transform: c.transform },
      mention: { border: cs('#bl-match').borderTopWidth, bg: cs('#bl-match').backgroundColor, color: cs('#bl-match').color, file: box('#bl-file').height },
      check: { size: box('#todo').width, doneBg: cs('#done').backgroundColor },
      tabIcon: cs('#tab-icon').display,
      foot: cs('#foot').justifyContent,
      notice2: { top: box('#notice').top, bottom: box('#notice').bottom, h: innerHeight },
      tap: (() => { document.querySelectorAll('.modal-container, .menu, .notice-container').forEach((el) => { el.style.display = 'none'; }); const b = box('#todo'); const li = q('#todo').parentElement.getBoundingClientRect(); const y = b.top + b.height / 2; const hit = (x) => { const e = document.elementFromPoint(x, y); return e === q('#todo') || (e && e.tagName); };
        return { size: b.width, left12: hit(b.left - 12), right12: hit(b.right + 12), top: b.top - li.top, textLeft: (() => { const r = document.createRange(); r.selectNodeContents(q('#todo').nextSibling); return r.getBoundingClientRect().left - li.left; })(), layoutLeft: q('#todo').nextSibling && q('#todo').getBoundingClientRect().right }; })(),
    });
  });
  </script></body></html>`;
}

function render(room, host, mobile, phone) {
  const file = join(dir, `inklinerl-${room}-${host ? host.version : 'none'}${phone ? '-phone' : mobile ? '-touch' : ''}.html`);
  writeFileSync(file, fixture(room, host, mobile, phone));
  const m = dumpDom(file).match(/<pre id="out">([\s\S]*?)<\/pre>/);
  assert.ok(m && m[1].trim(), 'the fixture printed nothing');
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
}

const rgba = (s) => {
  const m = s.match(/rgba?\(([^)]+)\)/) || s.match(/color\(srgb ([^)]+)\)/);
  assert.ok(m, `not a colour: ${s}`);
  const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (s.startsWith('color(')) { parts[0] *= 255; parts[1] *= 255; parts[2] *= 255; }
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
};
const near = (got, want, what) => {
  const g = rgba(got);
  assert.ok(g.slice(0, 3).every((v, i) => Math.abs(v - want[i]) <= 2), `${what}: got ${got}, want rgb(${want.join(', ')})`);
};
const hue = ([r, g, b]) => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};
const chroma = ([r, g, b]) => Math.max(r, g, b) - Math.min(r, g, b);
const warm = (s) => { const c = rgba(s); return chroma(c) > 60 && (hue(c) <= 24 || hue(c) >= 345); };
const clear = (s) => /rgba\(0, 0, 0, 0\)|transparent/.test(s);

const hosts = [null, ...hostBuilds()];
for (const host of hosts) {
  for (const room of ['theme-dark', 'theme-light']) {
    const label = `[${room === 'theme-dark' ? 'ink' : 'paper'}, ${host ? `behind app.css ${host.version}` : 'theme alone'}]`;
    const r = render(room, host, false);
    const t = TEXT[room];

    test(`a menu is a tool: 4 px inset, 32 px items, 16 px icons in text-2, the small float ${label}`, () => {
      assert.equal(r.menu.pad, '4px');
      if (host) assert.ok(Math.abs(r.menu.item - 32) < 0.6, `a menu item is ${r.menu.item} px, not 32`);
      /* the icon's box and the row's flex come from app.css: measured behind it */
      if (host) assert.equal(Math.round(r.menu.iconSize), 16, `a menu icon is ${r.menu.iconSize} px`);
      near(r.menu.icon, DIM[room], 'menu icon');
      assert.match(r.menu.shadow, /8px 20px -6px/, `the menu does not carry --ik-float-sm: ${r.menu.shadow}`);
      assert.ok(!warm(r.menu.sel), `the selected item is warm: ${r.menu.sel}`);
    });

    test(`Delete is in the text colour, never red or the marker; the submenu chevron is faint ${label}`, () => {
      near(r.menu.del, t, 'Delete');
      assert.ok(!warm(r.menu.delIcon), `the Delete icon is warm: ${r.menu.delIcon}`);
      assert.ok(!warm(r.menu.chev), `the chevron is warm: ${r.menu.chev}`);
      const a = rgba(r.menu.chev);
      assert.ok(Math.abs(a[0] - t[0]) > 20 || a[3] < 0.9, `the chevron is in the full text colour: ${r.menu.chev}`);
    });

    test(`a key in a menu item is bare: no cap, no ring ${label}`, () => {
      assert.ok(clear(r.menu.kbdBg), `the key has a ground: ${r.menu.kbdBg}`);
      assert.equal(r.menu.kbdShadow, 'none');
    });

    test(`palette rows are 32 px, the plugin follows the command as meta, keys are bare ${label}`, () => {
      assert.ok(Math.abs(r.cmd.row - 32) < 0.6, `a command row is ${r.cmd.row} px`);
      assert.ok(Math.abs(r.cmd.fileRow - 32) < 0.6, `a note row is ${r.cmd.fileRow} px`);
      assert.ok(r.cmd.prefixX > r.cmd.nameX, `the plugin (${r.cmd.prefixX}) is not after the name (${r.cmd.nameX})`);
      assert.match(r.cmd.prefixAfter, /none|normal/, `the plugin still ends in ": " (${r.cmd.prefixAfter})`);
      assert.equal(r.cmd.prefixSize, '12px');
      assert.ok(clear(r.cmd.keyBg), `the row's key has a ground: ${r.cmd.keyBg}`);
      assert.equal(r.cmd.keyShadow, 'none');
    });

    test(`a switcher title stays one run of text; an alias row keeps one line ${label}`, () => {
      assert.notEqual(r.cmd.fileTitleDisplay, 'flex', 'a flex title spaces out every highlighted letter');
      assert.ok(Math.abs(r.cmd.aliasRow - 32) < 0.6, `an alias row is ${r.cmd.aliasRow} px, not one 32 px line`);
    });

    if (host) test(`a notice is a quiet toast at the bottom right, at most 360 px ${label}`, () => {
      assert.ok(r.notice.right >= 8 && r.notice.right <= 40, `the notice sits ${r.notice.right} px from the right`);
      assert.ok(r.notice.bottom >= 24 && r.notice.bottom <= 80, `the notice sits ${r.notice.bottom} px from the bottom`);
      assert.ok(r.notice.width <= 360.5, `the notice is ${r.notice.width} px wide`);
      assert.match(r.notice.shadow, /8px 20px -6px/, `the notice does not carry --ik-float-sm: ${r.notice.shadow}`);
      near(r.notice.cta, t, 'Undo');
      assert.ok(!warm(r.notice.bg), `the notice ground is warm: ${r.notice.bg}`);
    });

    test(`a linked mention is a row of text-2, no box ${label}`, () => {
      assert.equal(r.mention.border, '0px');
      assert.ok(clear(r.mention.bg), `the mention has a card ground: ${r.mention.bg}`);
      near(r.mention.color, DIM[room], 'mention');
      if (host) assert.ok(Math.abs(r.mention.file - 32) < 0.6, `a source row is ${r.mention.file} px`);
    });

    test(`a task checkbox is 16 px; ticked, a soft fill, not a solid square ${label}`, () => {
      if (host) assert.equal(Math.round(r.check.size), 16);   /* the box's size is app.css reading --checkbox-size */
      const a = rgba(r.check.doneBg);
      assert.ok(a[3] < 0.3, `the ticked box is solid: ${r.check.doneBg}`);
    });

    if (host) test(`a note's tab shows its icon ${label}`, () => {
      assert.notEqual(r.tabIcon, 'none');
    });

    test(`the suggester's foot hints start from the left, as in the mockups ${label}`, () => {
      assert.match(r.foot, /flex-start|start/, `the foot is ${r.foot}`);
    });

    const m = render(room, host, true);
    test(`touch: menu items and palette rows are 44 px ${label}`, () => {
      assert.ok(m.menu.item >= 43.5, `a menu item on touch is ${m.menu.item} px`);
      assert.ok(m.cmd.row >= 43.5, `a palette row on touch is ${m.cmd.row} px`);
    });

    if (host) test(`touch: a task checkbox looks 16 px and takes a tap 12 px outside it, without moving ${label}`, () => {
      assert.equal(Math.round(m.tap.size), 16, `the box on touch is ${m.tap.size} px`);
      assert.ok(m.tap.left12 && m.tap.right12, `a tap 12 px beside the box misses it: ${JSON.stringify(m.tap)}`);
      assert.ok(Math.abs(m.tap.top - r.tap.top) < 0.6, `the box moved in its row: ${r.tap.top} -> ${m.tap.top}`);
      assert.ok(Math.abs(m.tap.textLeft - r.tap.textLeft) < 0.6, `the task's words moved: ${r.tap.textLeft} -> ${m.tap.textLeft}`);
      assert.notEqual(r.tap.left12, true, 'under a mouse the box takes clicks outside itself');
    });

    if (host) test(`phone: a notice sits above the bottom bar, clear of the view header ${label}`, () => {
      const p = render(room, host, true, true);
      assert.ok(p.notice2.top > 120, `the notice starts ${p.notice2.top} px from the top, over the header`);
      assert.ok(p.notice2.bottom < p.notice2.h - 48, `the notice ends ${p.notice2.h - p.notice2.bottom} px above the bottom, on the bar`);
      assert.match(p.notice.shadow, /8px 20px -6px/, `the phone notice does not carry --ik-float-sm: ${p.notice.shadow}`);
      near(p.notice.cta, t, 'Undo on a phone');
    });
  }
}
