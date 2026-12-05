/* NOTES AND MENTIONS (2.4.1, src/89-notes.css; ICOR-63).
 *
 * The INKLINERL audit of notes and backlinks: the mentions under a note start
 * 32 px after its last line, one divider above them, Unlinked mentions one
 * quiet line until asked, no "No backlinks found." in the note, room between
 * mention rows, a note's "1" on hover only, date chips that never make their
 * line taller, 12 px under the type chip, room inside inline code. Rendered
 * on Obsidian's own DOM (read off the app, 1.15.1) in both rooms, with the
 * theme alone and behind every app.css this machine has.
 * THEME_CSS=<path> renders another build: 2.4.0 fails here.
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
const dir = mkdtempSync(join(tmpdir(), 'inkline-notes-'));
const TEXT = { 'theme-dark': [246, 243, 236], 'theme-light': [9, 10, 12] };
const icon = '<svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16v16H4z"></path></svg>';

const pane = (id, results) => `<div class="backlink-pane node-insert-event" id="${id}">
  <div class="tree-item-self is-clickable" id="${id}-head"><span class="tree-item-icon collapse-icon">${icon}</span><div class="tree-item-inner">Linked mentions</div><div class="tree-item-flair-outer"><span class="tree-item-flair">${results ? 2 : 0}</span></div></div>
  <div class="search-result-container">${results ? `<div class="search-results-children">
    <div class="tree-item search-result" id="${id}-r1"><div class="tree-item-self search-result-file-title is-clickable" id="${id}-file"><div class="tree-item-icon collapse-icon">${icon}</div><div class="tree-item-inner">Fri 4 Dec</div><div class="tree-item-flair-outer" id="${id}-count"><span class="tree-item-flair">1</span></div></div>
      <div class="search-result-file-matches" id="${id}-matches"><div class="search-result-file-match tappable" id="${id}-m1"><span>another test about </span><span class="search-result-file-matched-text" id="${id}-hit">Paco</span><span> if it works</span></div><div class="search-result-file-match tappable" id="${id}-m2"><span>and </span><span class="search-result-file-matched-text">Paco</span><span> again</span></div></div></div>
    <div class="tree-item search-result" id="${id}-r2"><div class="tree-item-self search-result-file-title is-clickable"><div class="tree-item-icon collapse-icon">${icon}</div><div class="tree-item-inner">Holista conversation</div></div>
      <div class="search-result-file-matches"><div class="search-result-file-match tappable"><span>I met </span><span class="search-result-file-matched-text">Paco</span></div></div></div>
  </div>` : '<div class="search-results-children" style="min-height: 0px;"></div><div class="search-empty-state" id="' + id + '-empty">No backlinks found.</div>'}</div>
  <div class="tree-item-self is-clickable is-collapsed" id="${id}-unl"><span class="tree-item-icon collapse-icon" id="${id}-unl-icon">${icon}</span><div class="tree-item-inner" id="${id}-unl-inner">Unlinked mentions</div><div class="tree-item-flair-outer"></div></div>
  <div class="search-result-container" style="display: none;"></div>
</div>`;

const editor = (id, results) => `<div class="markdown-source-view cm-s-obsidian mod-cm6 is-live-preview" style="width: 700px"><div class="cm-editor"><div class="cm-scroller"><div class="cm-sizer" id="${id}-sizer" style="display: flex; flex-direction: column; min-height: 600px">
  <div class="ico-type-badge-row" id="${id}-badge"><button class="ik-chip ico-type-badge">Person</button></div>
  <div class="inline-title" id="${id}-title">Paco</div>
  <div class="cm-contentContainer"><div class="cm-content" id="${id}-content" style="tab-size: 4; padding-bottom: 100px;">
    <div class="cm-line" id="${id}-last">It stays unread (<span class="cm-inline-code" id="${id}-code">consumed: false</span>) until read, on <span class="ico-day-pill is-unwritten" id="${id}-day"><span class="ico-day-pill__icon">${icon}</span><span class="ico-day-pill__text" id="${id}-daytext">Sat 5 Dec</span></span>.</div>
    <div class="cm-line" id="${id}-end"><div class="nested-box markdown-source-view mod-cm6"><div class="cm-sizer"><div class="cm-contentContainer"><div class="cm-content" id="${id}-nested" style="padding-bottom: 5px;">inside a box</div></div></div></div></div>
  </div></div>
  <div class="embedded-backlinks" id="${id}-emb"><div class="nav-header" id="${id}-nav"><div class="nav-buttons-container"><div class="clickable-icon nav-action-button">${icon}</div></div></div>${pane(id + '-p', results)}</div>
</div></div></div></div>`;

function fixture(room, host) {
  return `<!doctype html><html><head><style>* { box-sizing: border-box; } body { margin: 0; width: 1600px; height: 2400px; }</style>
  <style>${host ? host.css : ''}</style><style>${themeCss}</style></head>
  <body class="${room} mod-macos is-frameless obsidian-app is-focused"><div class="workspace" style="display: block">
  <div class="workspace-leaf" style="position: absolute; top: 0; left: 0; width: 760px"><div class="workspace-leaf-content" data-type="markdown">${editor('full', true)}</div></div>
  <div class="workspace-leaf" style="position: absolute; top: 0; left: 800px; width: 760px"><div class="workspace-leaf-content" data-type="markdown">${editor('none', false)}</div></div>
  <div class="workspace-leaf" style="position: absolute; top: 1300px; left: 0; width: 300px"><div class="workspace-leaf-content" data-type="backlink"><div class="view-content">${pane('side', false)}</div></div></div>
  <div class="workspace-leaf" style="position: absolute; top: 1500px; left: 0; width: 260px"><div class="workspace-leaf-content" data-type="backlink"><div class="view-content"><div class="backlink-pane"><div class="tree-item search-result"><div class="tree-item-self search-result-file-title is-clickable" id="wrap"><div class="tree-item-icon collapse-icon" id="wrap-icon">${icon}</div><div class="tree-item-inner" id="wrap-inner">2026-12-04_another-test-about-paco-if-it-works</div></div></div></div></div></div></div>
  <div class="menu" style="position: absolute; top: 1700px; left: 0; width: 220px; max-width: 220px"><div class="menu-scroll"><div class="menu-group"><div class="menu-item tappable" id="mi"><div class="menu-item-icon" id="mi-icon">${icon}</div><div class="menu-item-title" id="mi-title" style="flex: 1 1 0; min-width: 0; white-space: normal">Open the note in a new window beside this one</div></div><div class="menu-item tappable" id="mi1"><div class="menu-item-icon">${icon}</div><div class="menu-item-title">Rename</div></div></div></div></div>
  </div><pre id="out"></pre>
  <script>
  const q = (s) => document.querySelector(s);
  const cs = (s, p) => getComputedStyle(q(s), p);
  const box = (s) => q(s).getBoundingClientRect();
  const shown = (s) => cs(s).display !== 'none' && box(s).height > 0;
  document.fonts.ready.then(() => {
    document.querySelectorAll('*').forEach((el) => el.getAnimations && el.getAnimations().forEach((a) => a.finish()));
    const borders = [...q('#full-emb').querySelectorAll('*'), q('#full-emb')].filter((e) => e.getBoundingClientRect().width > 300)
      .flatMap((e) => { const s = getComputedStyle(e), out = []; if (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none') out.push(e.getBoundingClientRect().top); if (parseFloat(s.borderBottomWidth) > 0 && s.borderBottomStyle !== 'none') out.push(e.getBoundingClientRect().bottom); return out; });
    document.getElementById('out').textContent = JSON.stringify({
      gap: box('#full-emb').top - box('#full-end').bottom,
      contentPad: cs('#full-content').paddingBottom,
      nestedPad: cs('#full-nested').paddingBottom,
      borders,
      headToRows: box('#full-p-file').top - box('#full-p-head').bottom,
      fileToSentence: box('#full-p-matches').top - box('#full-p-file').bottom,
      sentenceToSentence: box('#full-p-m2').top - box('#full-p-m1').bottom,
      noteToNote: box('#full-p-r2').top - box('#full-p-r1').bottom,
      count: cs('#full-p-count').opacity,
      hit: cs('#full-p-hit').color,
      unl: { after: cs('#full-p-unl-inner', '::after').content, size: cs('#full-p-unl-inner').fontSize, icon: cs('#full-p-unl-icon').display, h: box('#full-p-unl').height },
      empty: { head: shown('#none-p-head'), text: shown('#none-p-empty'), unl: shown('#none-p-unl'), sideHead: shown('#side-head'), sideText: shown('#side-empty') },
      day: { border: cs('#full-daytext').borderBottomWidth, deco: cs('#full-daytext').textDecorationLine, style: cs('#full-daytext').textDecorationStyle, lineH: box('#full-last').height, chipH: box('#full-day').height },
      first: (() => { const line = (el) => { const r = document.createRange(); r.selectNodeContents(el.firstChild); return r.getClientRects()[0]; };
        const c = (r) => r.top + r.height / 2;
        const w = line(q('#wrap-inner')), m = line(q('#mi-title'));
        return { wrapLines: box('#wrap-inner').height, wrapOff: c(q('#wrap-icon svg').getBoundingClientRect()) - c(w), menuLines: box('#mi-title').height, menuOff: c(q('#mi-icon svg').getBoundingClientRect()) - c(m), oneRow: box('#mi1').height, oneRowFile: box('#full-p-file').height }; })(),
      badgeGap: parseFloat(cs('#full-badge').marginBottom),
      code: { l: cs('#full-code').paddingLeft, r: cs('#full-code').paddingRight, clone: cs('#full-code').boxDecorationBreak || cs('#full-code').webkitBoxDecorationBreak },
    });
  });
  </script></body></html>`;
}

function render(room, host) {
  const file = join(dir, `notes-${room}-${host ? host.version : 'none'}.html`);
  writeFileSync(file, fixture(room, host));
  const m = dumpDom(file).match(/<pre id="out">([\s\S]*?)<\/pre>/);
  assert.ok(m && m[1].trim(), 'the fixture printed nothing');
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
}
const rgb = (s) => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
const near = (got, want, what) => assert.ok(rgb(got).every((v, i) => Math.abs(v - want[i]) <= 2), `${what}: got ${got}, want rgb(${want.join(', ')})`);

for (const host of [null, ...hostBuilds()]) {
  for (const room of ['theme-dark', 'theme-light']) {
    const label = `[${room === 'theme-dark' ? 'ink' : 'paper'}, ${host ? `behind app.css ${host.version}` : 'theme alone'}]`;
    const r = render(room, host);

    test(`the mentions start 40 px under the last line, not 100 px (2.7.0, ICOR-75); a box inside the note keeps its own padding ${label}`, () => {
      assert.equal(r.contentPad, '0px', `the editor still pads its foot ${r.contentPad}`);
      assert.ok(Math.abs(r.gap - 40) < 1, `the mentions start ${r.gap} px under the last line`);
      assert.equal(r.nestedPad, '5px', 'a nested editor (an inline object box) lost its own padding');
    });

    if (host) test(`one divider above the mentions ${label}`, () => {
      assert.equal(r.borders.length, 1, `hairlines at ${r.borders.join(', ')}`);
    });

    test(`mention rows have room: 8 px under the head, between row and sentence and between sentences, 12 px between notes ${label}`, () => {
      assert.ok(r.headToRows >= 8 - 0.5, `${r.headToRows} px under the head`);
      assert.ok(r.fileToSentence >= 8 - 0.5, `${r.fileToSentence} px between a note and its sentence`);
      assert.ok(r.sentenceToSentence >= 8 - 0.5, `${r.sentenceToSentence} px between two sentences`);
      assert.ok(r.noteToNote >= 12 - 0.5, `${r.noteToNote} px between two notes`);
    });

    test(`a note's "1" shows on hover only; the name in the sentence is in the text colour ${label}`, () => {
      assert.equal(r.count, '0');
      near(r.hit, TEXT[room], 'the name in a mention');
    });

    test(`Unlinked mentions, folded, is one quiet line: "Look for unlinked mentions" ${label}`, () => {
      assert.match(r.unl.after, /Look for unlinked mentions/);
      assert.equal(r.unl.size, '0px', 'the bold head still shows its words');
      assert.equal(r.unl.icon, 'none', 'the fold arrow still shows');
    });

    test(`nothing links here: the note keeps only the quiet line; the side pane keeps its head without the empty sentence ${label}`, () => {
      assert.equal(r.empty.head, false, '"Linked mentions 0" still shows in the note');
      assert.equal(r.empty.text, false, '"No backlinks found." still shows in the note');
      assert.equal(r.empty.unl, true, 'the quiet line is gone too');
      assert.equal(r.empty.sideHead, true, 'the side pane lost its head');
      assert.equal(r.empty.sideText, false, '"No backlinks found." still shows in the side pane');
    });

    test(`a date chip is underlined by a text decoration, dashed when unwritten, and never taller than its line ${label}`, () => {
      assert.equal(r.day.border, '0px');
      assert.match(r.day.deco, /underline/);
      assert.equal(r.day.style, 'dashed');
    });

    if (host) test(`a row of two lines keeps its icon on the first line; one line stays a 32 px row ${label}`, () => {
      assert.ok(r.first.wrapLines > 30, `the note name did not wrap (${r.first.wrapLines} px)`);
      assert.ok(Math.abs(r.first.wrapOff) <= 1.5, `the side pane's icon sits ${r.first.wrapOff} px off the first line`);
      assert.ok(r.first.menuLines > 30, `the menu item did not wrap (${r.first.menuLines} px)`);
      assert.ok(Math.abs(r.first.menuOff) <= 1.5, `the menu icon sits ${r.first.menuOff} px off the first line`);
      assert.ok(Math.abs(r.first.oneRow - 32) < 0.6, `a one-line menu item is ${r.first.oneRow} px`);
      assert.ok(Math.abs(r.first.oneRowFile - 32) < 0.6, `a one-line note row is ${r.first.oneRowFile} px`);
    });

    if (host) test(`12 px under the type chip; inline code has 6 px sides and keeps them at a break ${label}`, () => {
      assert.ok(Math.abs(r.badgeGap - 12) < 1, `${r.badgeGap} px under the type chip`);
      assert.equal(r.code.l, '6px');
      assert.equal(r.code.r, '6px');
      assert.equal(r.code.clone, 'clone');
    });
  }
}
