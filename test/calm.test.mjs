/* The marker is never a ring, a fill or a frame (2.3.1, run-3 design review).
 *
 * INKLINER keeps the marker (#FF5A2D) for at most one small sign per view, and
 * never as an outline or a fill on selection, focus or a folded item. This
 * gate renders the states the review found, in both rooms, behind Obsidian's
 * own app.css when one is installed (the theme has to beat the host, not just
 * match an element), and reads the source for the rest.
 *
 *   #5   selected text: white 18% on ink, black 12% on paper
 *   #6   the focused file-tree row: a 1 px hairline at 40% text
 *   #9   the sync icon: 45% grey; only a real sync error keeps a colour, red
 *   #10  one close button: a plain X at 70% grey, in pickers and dialogs
 *   R3-13 the banner wordmark: the same pixels in both rooms
 *   N1   (round 2) a tooltip stays 8 px clear of its control on every side,
 *        placed the way Obsidian places it (app.js gt(): from the box it
 *        measures on the first frame, gap 8, plus 5 for an arrow above)
 *   round 2: a selected canvas card and the selection box are a 70% hairline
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
const themeCss = readFileSync(resolve(repo, 'theme.css'), 'utf8');
const dir = mkdtempSync(join(tmpdir(), 'inkline-calm-'));

/* the room's text at a given strength, as the theme writes it */
const TEXT = { 'theme-dark': [246, 243, 236], 'theme-light': [9, 10, 12] };

function fixture(room, host) {
  return `<!doctype html><html><head><style>
  * { box-sizing: border-box; }
  body { margin: 0; width: 900px; height: 700px; }
  </style>
  <style>${host ? host.css : ''}</style>
  <style>${themeCss}</style></head>
  <body class="${room} mod-macos is-frameless obsidian-app">
  <p id="para">Selected words</p>
  <div class="workspace-leaf mod-active"><div class="nav-files-container">
    <div class="tree-item nav-folder"><div id="focused" class="tree-item-self nav-folder-title has-focus" data-path="Notes">
      <div class="tree-item-inner nav-folder-title-content">Notes</div></div></div>
  </div></div>
  <div class="status-bar"><div class="status-bar-item plugin-sync">
    <div class="status-bar-item-segment"><span id="sync-off" class="status-bar-item-icon sync-status-icon mod-error"><svg class="svg-icon lucide-refresh-cw-off"></svg></span></div>
  </div><div class="status-bar-item plugin-sync" aria-label="Uninitialized">
    <span id="sync-off-bare" class="status-bar-item-icon sync-status-icon mod-error"><svg class="svg-icon refresh-cw-off"></svg></span>
    <div class="status-bar-item-segment"><span id="sync-error" class="status-bar-item-icon sync-status-icon mod-error"><svg class="svg-icon sync-small"></svg></span></div>
    <div class="status-bar-item-segment"><span id="sync-working" class="status-bar-item-icon sync-status-icon mod-working"><svg class="svg-icon sync-small"></svg></span></div>
    <div class="status-bar-item-segment"><span id="sync-ok" class="status-bar-item-icon sync-status-icon mod-success"><svg class="svg-icon check-small"></svg></span></div>
  </div></div>
  <div class="modal-container"><div class="modal"><div id="modal-close" class="modal-close-button"></div></div></div>
  <div class="prompt"><div class="prompt-input-container"><input class="prompt-input" type="text" value="a">
    <div id="clear" class="search-input-clear-button"></div></div></div>
  <div class="canvas-wrapper"><div class="canvas-node is-selected" id="card"><div class="canvas-node-container" id="card-box"></div></div>
    <div class="canvas-selection" id="marquee"></div></div>
  <button id="ctl" style="position: fixed; top: 300px; left: 420px; width: 40px; height: 28px">+</button>
  <pre id="out"></pre>
  <script>
  /* Obsidian's tooltip placement, app.js 1.15.1 gt(): gap n = 8, 5 more above
     for the arrow, the label measured right after it is attached (the first
     frame of its entrance), then its measured size written back inline. */
  const place = (side) => {
    const ctl = q('#ctl').getBoundingClientRect(), n = 8;
    const tip = document.createElement('div'); tip.className = 'tooltip'; tip.textContent = 'Zoom in to the card';
    tip.appendChild(Object.assign(document.createElement('div'), { className: 'tooltip-arrow' }));
    let m = 0, g = 0;
    if (side === 'bottom') { m = ctl.top + ctl.height + n; g = ctl.left + ctl.width / 2; }
    if (side === 'right') { m = ctl.top + ctl.height / 2; g = ctl.left + ctl.width + n; tip.classList.add('mod-right'); }
    if (side === 'left') { m = ctl.top + ctl.height / 2; g = ctl.left - n; tip.classList.add('mod-left'); }
    if (side === 'top') { m = ctl.top - n - 5; g = ctl.left + ctl.width / 2; tip.classList.add('mod-top'); }
    tip.style.top = '0px'; tip.style.left = '0px'; document.body.appendChild(tip);
    const b = tip.getBoundingClientRect();
    const v = side === 'bottom' || side === 'top' ? b.width / 2 : b.width;
    const y = side === 'right' || side === 'left' ? b.height / 2 : b.height;
    if (side === 'left') g -= v; else if (side === 'top') m -= y;
    tip.style.top = m + 'px'; tip.style.left = g + 'px'; tip.style.width = b.width + 'px'; tip.style.height = b.height + 'px';
    return tip;
  };
  const gapOf = (side, tip) => {
    const c = q('#ctl').getBoundingClientRect(), t = tip.getBoundingClientRect();
    return Math.round(({ bottom: t.top - c.bottom, top: c.top - t.bottom, left: c.left - t.right, right: t.left - c.right })[side] * 10) / 10;
  };
  const q = (s) => document.querySelector(s);
  const cs = (s, p) => getComputedStyle(q(s), p);
  const alphaBox = (url) => new Promise((done) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height).data;
      let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
      for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
        if (d[(y * c.width + x) * 4 + 3] > 20) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      }
      let alpha = 0; for (let i = 3; i < d.length; i += 4) alpha += d[i];
      done({ w: img.width, h: img.height, box: [x0, y0, x1, y1], alpha });
    };
    img.onerror = () => done(null);
    img.src = url;
  });
  const banner = (cls) => {
    const probe = document.createElement('div'); probe.className = cls; document.body.appendChild(probe);
    const v = getComputedStyle(probe).getPropertyValue('--icor-banner').trim();
    probe.remove();
    const m = v.match(/url\\("?([^")]+)"?\\)/); return m ? m[1] : null;
  };
  (async () => {
    /* in the app the faces are loaded long before a tooltip shows */
    await document.fonts.ready;
    const gaps = {};
    for (const side of ['bottom', 'top', 'left', 'right']) {
      const tip = place(side);
      tip.getAnimations().forEach((a) => a.finish());   /* where it comes to rest */
      gaps[side] = gapOf(side, tip);
      tip.remove();
    }
    const dark = banner('theme-dark'), light = banner('theme-light');
    document.getElementById('out').textContent = JSON.stringify({
      selection: cs('#para', '::selection').backgroundColor,
      focused: cs('#focused').boxShadow,
      sync: { off: cs('#sync-off').color, offBare: cs('#sync-off-bare').color, offBareSvg: cs('#sync-off-bare svg').color, error: cs('#sync-error').color, working: cs('#sync-working').color, ok: cs('#sync-ok').color },
      modalClose: { color: cs('#modal-close').color, bg: cs('#modal-close').backgroundColor },
      clear: { color: cs('#clear').color, bg: cs('#clear').backgroundColor, mask: cs('#clear', '::after').webkitMaskImage },
      gaps,
      card: { border: cs('#card-box').borderTopColor, width: cs('#card-box').borderTopWidth, shadow: cs('#card-box').boxShadow },
      marquee: { border: cs('#marquee').borderTopColor, width: cs('#marquee').borderTopWidth, bg: cs('#marquee').backgroundColor },
      banner: { same: dark === light, dark: dark && await alphaBox(dark), light: light && await alphaBox(light) },
    });
  })();
  </script></body></html>`;
}

function render(room, host) {
  const file = join(dir, `calm-${room}-${host ? host.version : 'none'}.html`);
  writeFileSync(file, fixture(room, host));
  const m = dumpDom(file).match(/<pre id="out">([\s\S]*?)<\/pre>/);
  assert.ok(m && m[1].trim(), 'the fixture printed nothing');
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
}

/* a computed colour, as [r, g, b, a] */
const rgba = (s) => {
  const m = s.match(/rgba?\(([^)]+)\)/) || s.match(/color\(srgb ([^)]+)\)/);
  assert.ok(m, `not a colour: ${s}`);
  const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (s.startsWith('color(')) { parts[0] *= 255; parts[1] *= 255; parts[2] *= 255; }
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
};
const near = (got, want, what) => {
  const g = rgba(got);
  const ok = g.every((v, i) => Math.abs(v - want[i]) <= (i === 3 ? 0.02 : 1.5));
  assert.ok(ok, `${what}: got ${got}, want rgba(${want.join(', ')})`);
};
/* the marker's hue is 13 degrees (#FF5A2D); the alert red sits at 0 */
const hue = ([r, g, b]) => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};
const isMarker = (s) => { const h = hue(rgba(s)); return h >= 8 && h <= 24; };

const hosts = [null, ...hostBuilds()];
for (const host of hosts) {
  for (const room of ['theme-dark', 'theme-light']) {
    const label = `[${room === 'theme-dark' ? 'ink' : 'paper'}, ${host ? `behind app.css ${host.version}` : 'theme alone'}]`;
    const r = render(room, host);
    const t = TEXT[room];

    test(`selected text is a neutral wash, not the marker ${label}`, () => {
      near(r.selection, room === 'theme-dark' ? [255, 255, 255, 0.18] : [0, 0, 0, 0.12], 'selection');
    });

    test(`the focused file-tree row is a 1 px hairline at 40% text ${label}`, () => {
      assert.match(r.focused, /0px 0px 0px 1px$/, `box-shadow is ${r.focused}`);
      near(r.focused.replace(/ 0px 0px 0px 1px$/, ''), [...t, 0.4], 'focus hairline');
    });

    test(`the sync icon is 45% grey; only a real error is red, never the marker ${label}`, () => {
      /* the off glyph under both class spellings: lucide-refresh-cw-off (app.js
         1.15.1) and refresh-cw-off (the run-3 vault, "Uninitialized") */
      for (const k of ['off', 'offBare', 'offBareSvg', 'working', 'ok']) near(r.sync[k], [...t, 0.45], `sync ${k}`);
      assert.ok(!isMarker(r.sync.error), `the real error state is the marker: ${r.sync.error}`);
      const [er, eg] = rgba(r.sync.error);
      assert.ok(er > 180 && eg < 80, `the real error state is not red: ${r.sync.error}`);
    });

    test(`one close button: a plain X at 70% grey in dialogs and pickers ${label}`, () => {
      near(r.modalClose.color, [...t, 0.7], 'dialog close');
      near(r.clear.color, [...t, 0.7], 'picker clear');
      assert.match(r.modalClose.bg, /rgba\(0, 0, 0, 0\)|transparent/, 'the dialog close sits on a plate');
      assert.match(r.clear.bg, /rgba\(0, 0, 0, 0\)|transparent/, 'the picker close sits on a plate');
      assert.match(r.clear.mask, /M18 6 6 18/, 'the picker close is not the plain X glyph');
      assert.doesNotMatch(r.clear.mask, /fill-rule/, 'the picker close is still the filled disc');
    });

    /* placement is the host's (position: fixed and the centring transform are
       app.css), so it is measured behind it */
    if (host) test(`a tooltip stays 8 px clear of its control on every side, as Obsidian places it ${label}`, () => {
      for (const [side, gap] of Object.entries(r.gaps)) {
        assert.ok(gap >= 7.5 && gap <= 8.5, `the ${side} tooltip sits ${gap} px from its control, not 8 (${JSON.stringify(r.gaps)})`);
      }
    });

    test(`a selected canvas card and the selection box are a 70% hairline, not the marker ${label}`, () => {
      near(r.card.border, [...t, 0.7], 'selected card border');
      assert.equal(r.card.shadow, 'none', `the selected card still has a ring: ${r.card.shadow}`);
      near(r.marquee.border, [...t, 0.7], 'selection box');
      assert.equal(r.marquee.width, '1px', `the selection box is ${r.marquee.width}`);
      assert.match(r.marquee.bg, /rgba\(0, 0, 0, 0\)|transparent/, `the selection box is washed: ${r.marquee.bg}`);
    });

    if (!host && room === 'theme-dark') {
      test('the banner wordmark is the same size and weight in both rooms; only the colours swap', () => {
        const { dark, light, same } = r.banner;
        assert.ok(dark && light, 'a banner image did not decode');
        assert.ok(!same, 'the paper room shows the ink artwork: its wordmark would be pale on paper');
        assert.deepEqual([light.w, light.h], [dark.w, dark.h], 'the canvases differ');
        assert.deepEqual(light.box, dark.box, 'the wordmark sits in a different box in the paper room');
        assert.ok(Math.abs(light.alpha - dark.alpha) / dark.alpha < 0.01, 'the wordmark is heavier or lighter in the paper room');
      });
    }
  }
}

/* What a render cannot reach (focus-visible needs a keyboard): no rule for a
   focus, selection, checked or folded state reads the marker. */
test('no focus, selection or folded-state rule in theme.css reads the marker', () => {
  const body = themeCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const STATE = /:focus|::selection|\.has-focus|\.is-selected|:checked|\.is-collapsed|is-being-renamed|is-being-dragged-over/;
  const MARKER = /--ink-marker\b|--ink-marker-(?!selection)[a-z-]+|--ik-marker\b|--interactive-accent\b|#ff5a2d/i;
  const bad = [...body.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, sel, decl]) => STATE.test(sel) && MARKER.test(decl))
    .map(([, sel]) => sel.trim().slice(0, 140));
  assert.deepEqual(bad, [], `state rules painted in the marker:\n  ${bad.join('\n  ')}`);
  for (const tok of ['--ink-fold-halo', '--background-modifier-border-focus']) {
    for (const m of themeCss.matchAll(new RegExp(`${tok}:\\s*([^;]+);`, 'g'))) {
      assert.doesNotMatch(m[1], /255, 90, 45|212, 63, 22|ink-marker/, `${tok} is the marker: ${m[1]}`);
    }
  }
});
