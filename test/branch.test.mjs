/* The branch (1.11.0, Tom 2026-11-28): the content of a coloured folder takes
 * that folder's colour.
 *
 * Measured behind Obsidian's own app.css (test/obsidian-host.mjs), because the
 * mechanism works by redefining Obsidian's --nav-item-color and
 * --nav-collapse-icon-color: a rule that sets a variable has proved nothing
 * until the host's rows actually paint with it.
 *
 * The tree is nested the way Obsidian nests it (.nav-folder > .nav-folder-title
 * + .nav-folder-children), with the case Tom's screenshot showed: a dated
 * Workbench folder ("08 Workbench/2026-11-28 ...") and a README inside 08
 * Workbench, which rendered grey under a coloured Workbench until 1.10.0.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { dumpDom } from './chrome.mjs';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { hostBuilds } from './obsidian-host.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const themeCss = readFileSync(resolve(repo, 'theme.css'), 'utf8');
const dir = mkdtempSync(join(tmpdir(), 'inkline-branch-'));
let shot = 0;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const file = (id, path) => `<div class="tree-item nav-file"><div id="${id}" class="tree-item-self nav-file-title" data-path="${esc(path)}">`
  + `<div class="tree-item-inner nav-file-title-content">${esc(path.split('/').pop())}</div></div></div>`;
/* a folder: its title, then its children; `box` is extra markup on the container (the plugin's branch) */
const folder = (id, path, inner = '', { box = '', row = '' } = {}) => `<div id="${id}-box" class="tree-item nav-folder"${box}>`
  + `<div id="${id}" class="tree-item-self nav-folder-title mod-collapsible" data-path="${esc(path)}"${row}>`
  + `<div class="tree-item-icon collapse-icon nav-folder-collapse-indicator"><svg class="svg-icon right-triangle"></svg></div>`
  + `<div class="tree-item-inner nav-folder-title-content">${esc(path.split('/').pop())}</div></div>`
  + `<div class="tree-item-children nav-folder-children">${inner}</div></div>`;

const WB = '08 Workbench';
const DATED = `${WB}/2026-11-28 ICOR for Life 3.0 release`;
const plain = () => folder('notes', 'Notes', file('notesfile', 'Notes/hello.md'))
  + folder('journal', '03 Journal', folder('jyear', '03 Journal/2026', file('jentry', '03 Journal/2026/2026-11-28_walk.md')))
  + folder('mylife', '02 My Life', folder('goals', '02 My Life/Goals', file('goalfile', '02 My Life/Goals/Run a marathon.md'))
    + folder('topics', '02 My Life/Topics', file('topicfile', '02 My Life/Topics/Running.md')))
  + file('rootreadme', 'README.md');

/* Without the plugin: the theme's own fallback keys the stage folders by name. */
const TREE_THEME = folder('wb', WB,
  folder('dated', DATED, file('brief', `${DATED}/brief.md`) + folder('deep', `${DATED}/docs`, file('deepfile', `${DATED}/docs/notes.md`)))
  + folder('done', `${WB}/Done`)
  + file('readme', `${WB}/README.md`)) + plain();

/* With ICOR Interface 0.13.0: rows claimed (data-icor-kind) and the branch on the container, as the plugin writes them.
   A subfolder the member coloured differently (#123456) hands on its own colour. */
const claim = (kind, color, paper) => ({
  box: ` data-icor-branch="1" style="--room-branch:${color};--room-branch-paper:${paper}"`,
  row: ` data-icor-kind="${kind}" style="--room-color:${color};--room-color-paper:${paper}"`,
});
const TREE_PLUGIN = folder('wb', WB,
  folder('dated', DATED, file('brief', `${DATED}/brief.md`)
    + folder('custom', `${DATED}/mine`, file('customfile', `${DATED}/mine/x.md`), claim('family', '#123456', '#123456')),
  claim('family', '#fd63ff', '#ac43ad'))
  + file('readme', `${WB}/README.md`), claim('room', '#fd63ff', '#ac43ad')) + plain();

const IDS = ['wb', 'dated', 'brief', 'deep', 'deepfile', 'done', 'readme', 'custom', 'customfile', 'notes', 'notesfile', 'journal', 'jyear', 'jentry', 'rootreadme',
  'mylife', 'goals', 'goalfile', 'topics', 'topicfile'];

function measure(host, room, tree, offClass = '') {
  const f = join(dir, `b${shot++}.html`);
  writeFileSync(f, `<!doctype html><html><head><style>${host.css}</style><style>${themeCss}</style></head>
<body class="${room} ${offClass}"><div class="workspace-leaf-content" data-type="file-explorer"><div class="nav-files-container">
<div class="tree-item nav-folder mod-root"><div class="tree-item-children nav-folder-children">${tree}</div></div></div></div>
<pre id="out"></pre><script>
const out = {};
for (const id of ${JSON.stringify(IDS)}) {
  const el = document.getElementById(id);
  if (!el) continue;
  const c = el.querySelector('.nav-file-title-content, .nav-folder-title-content');
  /* the chevron is the svg: app.css paints it with --nav-collapse-icon-color */
  const a = el.querySelector('.collapse-icon svg');
  out[id] = { text: getComputedStyle(c).color, row: getComputedStyle(el).color, chevron: a ? getComputedStyle(a).color : null };
}
document.getElementById('out').textContent = JSON.stringify(out);
</script></body></html>`);
  const dom = dumpDom(f);
  const m = dom.match(/<pre id="out">([^<]*)<\/pre>/);
  if (!m) throw new Error('the fixture produced no measurement');
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
}

/* "rgb(r, g, b)" -> [r, g, b] */
const rgb = (s) => {
  const n = (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  /* color-mix() computes to color(srgb r g b) with channels 0..1 */
  return s.startsWith('color(') ? n.map((v) => v * 255) : n;
};
/* how far a colour has moved toward a hue: the distance to it, against the distance from the plain row colour */
const near = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
const PINK = { 'theme-dark': 'rgb(253, 99, 255)', 'theme-light': 'rgb(172, 67, 173)' };
const GREEN = { 'theme-dark': 'rgb(82, 244, 154)', 'theme-light': 'rgb(42, 124, 79)' };
const BLUE = { 'theme-dark': 'rgb(82, 113, 252)', 'theme-light': 'rgb(72, 99, 222)' };
const PURPLE = { 'theme-dark': 'rgb(136, 99, 243)', 'theme-light': 'rgb(91, 58, 192)' };

function suite(host) {
  const tag = ` (Obsidian ${host.version})`;
  for (const room of ['theme-dark', 'theme-light']) {
    for (const [how, tree] of [['the theme alone', TREE_THEME], ['ICOR Interface', TREE_PLUGIN]]) {
      test(`inside 08 Workbench everything takes Output's colour, ${how}, ${room}${tag}`, () => {
        const m = measure(host, room, tree);
        const base = m.notesfile.text; /* a file in a plain folder: the theme's own row colour */
        assert.equal(m.dated.text, PINK[room], 'the dated Workbench folder is not in the Output colour');
        for (const id of ['brief', 'readme'].concat(how === 'the theme alone' ? ['deepfile'] : [])) {
          assert.notEqual(m[id].text, base, `${id} is still the plain row colour`);
          assert.ok(near(m[id].text, PINK[room]) < near(base, PINK[room]), `${id} (${m[id].text}) did not move toward the Output colour`);
          assert.notEqual(m[id].text, PINK[room], `${id} is as loud as the folders: files are meant a step softer`);
        }
        assert.notEqual(m.dated.chevron, m.notes.chevron, 'the chevron of a Workbench subfolder is still the plain colour');
        assert.equal(m.jyear.text, BLUE[room], 'a Journal date folder is not in the Input colour (Journal is Input since 2.3.0)');
        assert.notEqual(m.jentry.text, base, 'a journal entry is still the plain row colour');
        if (how === 'ICOR Interface') {
          assert.ok(near(m.customfile.text, 'rgb(18, 52, 86)') < near(m.customfile.text, PINK[room]),
            'a subfolder coloured on its own did not hand on its own colour: the nearest coloured folder must win');
        }
      });
    }
  }

  for (const room of ['theme-dark', 'theme-light']) {
    test(`a type's own folder hands its type's colour on: a goal reads purple, a topic green, the theme alone, ${room}${tag}`, () => {
      const m = measure(host, room, TREE_THEME);
      assert.equal(m.goals.text, PURPLE[room], 'Goals is not in the teams purple');
      assert.equal(m.topics.text, GREEN[room], 'Topics is not in the Control colour');
      assert.ok(near(m.goalfile.text, PURPLE[room]) < near(m.goalfile.text, GREEN[room]), `a goal (${m.goalfile.text}) is nearer green than purple`);
      assert.ok(near(m.topicfile.text, GREEN[room]) < near(m.topicfile.text, PURPLE[room]), `a topic (${m.topicfile.text}) is nearer purple than green`);
    });
  }

  test(`a plain folder and a root file are untouched, and the switch off takes it all away${tag}`, () => {
    const on = measure(host, 'theme-dark', TREE_THEME);
    const off = measure(host, 'theme-dark', TREE_THEME, 'icor-rooms-off');
    assert.equal(on.notesfile.text, off.notesfile.text, 'a file in a plain folder changed colour');
    assert.equal(off.brief.text, off.notesfile.text, 'with folder colours off, a Workbench file is still coloured');
    assert.equal(off.dated.text, off.notes.text, 'with folder colours off, a Workbench folder is still coloured');
  });
}

const hosts = hostBuilds();
if (hosts.length === 0) {
  test('the branch, behind Obsidian\'s own app.css', {
    skip: 'no Obsidian install found on this machine, so the branch colour was NOT measured behind Obsidian. '
      + 'Install Obsidian, or point OBSIDIAN_ASAR at an obsidian.asar, to run this gate.',
  }, () => {});
} else {
  suite(hosts[hosts.length - 1]);
}
