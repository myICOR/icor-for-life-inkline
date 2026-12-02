/* Measures what the theme does to the file tree, in a real engine.
 *
 * Shared by rooms.test.mjs (which compares a build against the recorded
 * baseline) and by `node test/rooms-measure.mjs --record`, which writes that
 * baseline. Until 1.7.2 the baseline was a MEASUREMENT of 1.4.0, the last
 * release in which every rule was written out by hand; 1.8.0 re-recorded it
 * deliberately for the ICOR stage layout (stage colours, folders by full
 * name), and it is what every later build has to reproduce exactly: same
 * border, same tint, same glyph, same label, same colour, in both rooms.
 *
 * The fixture is the awkward tree on purpose: every stage folder, the same
 * folders under their names from before the stage layout, folders whose
 * number matches a stage folder but whose name does not (06 AI Team, 03 WiP),
 * named subfolders, an unnamed folder inside a stage folder (the family
 * floor), a date-nested folder and an AI-session folder (excluded from the
 * floor until 1.10.0, in their stage since 1.11.0), a plain root folder that
 * must stay untouched, and the housekeeping files. 1.11.0 re-recorded the
 * baseline for exactly those four probes (date, date2, wdate03, session).
 */

import { dumpDom } from './chrome.mjs';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, join } from 'node:path';
import { tmpdir } from 'node:os';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const BASELINE = resolve(repo, 'test', 'fixtures', 'rooms-baseline.json');

/* Every path is a probe. The id is what the measurement is keyed on.
   The ICOR stage layout (1.8.0): s* are the seven top folders by stage,
   l* the same folders under their names from before the stage layout, and
   the rest are what must NOT be a stage folder although its number says
   otherwise, the family floor, named subfolders, the exclusions and the
   plain folders. */
export const TREE = [
  ['w02', '02 My Life'],          /* the Workbench layout: Control */
  ['w03', '03 Journal'],
  ['w04', '04 Notes'],
  ['w05', '05 Contacts'],
  ['w06', '06 Sources'],
  ['w07', '07 Planner'],          /* Output */
  ['w08', '08 Workbench'],
  ['w09', '09 AI'],               /* Refine */
  ['w10', '10 Files'],            /* Control */
  ['w11', '11 Databases'],
  ['wfloor04', '04 Notes/Clients'],
  ['wfloor09', '09 AI/Log'],
  ['wdate03', '03 Journal/2026'],
  ['wkeys', '02 My Life/Key Elements'],   /* 2.3.0: a type's own folder wears its type's colour */
  ['wgoals', '02 My Life/Goals'],          /* goal: teams */
  ['wgoalsub', '02 My Life/Goals/Done'],
  ['wprojects', '02 My Life/Projects'],    /* project: teams */
  ['wtopics', '02 My Life/Topics'],        /* topic: control */
  ['whabits', '02 My Life/Habits'],        /* habit: output */
  ['wmonth03', '03 Journal/2026/12'],
  ['o00', '00 Inbox'],                     /* the folder order of 2026-12-02 */
  ['o00scan', '00 Inbox/Scanner Inbox'],
  ['o01', '01 Daily Notes'],
  ['o01month', '01 Daily Notes/2026/12'],
  ['o02', '02 Journal'],
  ['o02month', '02 Journal/2026/12'],
  ['o03', '03 My Life'],
  ['o03goals', '03 My Life/Goals'],
  ['o03projects', '03 My Life/Projects'],
  ['o03habits', '03 My Life/Habits'],
  ['o03topics', '03 My Life/Topics'],
  ['s00', '00 Daily Notes'],      /* Input */
  ['s01', '01 Inbox'],            /* Input */
  ['s02', '02 Inner World'],      /* Control */
  ['s03', '03 Outer World'],      /* Control */
  ['s04', '04 Assets'],           /* Control */
  ['s05', '05 Databases'],        /* Control */
  ['s06', '06 Planner'],          /* Output */
  ['l00', '00 Daily Scratchpad'], /* before the stage layout: Input */
  ['l02', '02 Planner'],          /* Output */
  ['l04', '04 Inner World'],      /* Control */
  ['l05', '05 Assets'],           /* Control */
  ['l06', '06 Outer World'],      /* Control */
  ['l07', '07 Databases'],        /* Control */
  ['aiteam', '06 AI Team'],       /* 2.x myPKA team: shares 06 with the Planner, in no stage */
  ['aiteamsub', '06 AI Team/Agents'],
  ['wip', '03 WiP'],              /* 2.x, nobody's folder any more */
  ['data07', '07 Data'],          /* a 07 that is not "07 Databases" */
  ['renamed', '02 Somewhere Else'],
  ['n02journal', '02 Inner World/Journal'],
  ['n02mylife', '02 Inner World/My Life'],
  ['n02goals', '02 Inner World/My Life/Goals'],
  ['n01outer', '01 Inbox/Outer World'],
  ['n04images', '04 Assets/Images'],
  ['nl04journal', '04 Inner World/Journal'],
  ['floor', '02 Inner World/Notes'],
  ['floor05', '05 Databases/mypka-health'],
  ['floor06', '06 Planner/Tasks'],
  ['date', '00 Daily Notes/2026'],
  ['date2', '00 Daily Notes/2026/11'],
  ['session', '02 Inner World/AI Sessions/2026-08-30_1312_open-note_abc123'],
  ['plain', 'Notes'],
  ['plainsub', 'Notes/Ideas'],
];

export const FILES = [
  ['fclaude', 'CLAUDE.md'],
  ['freadme', 'README.md'],
  ['fnote', 'Notes/hello.md'],
];

function fixture(themeCss, room, extraAttrs = {}) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const folders = TREE.map(([id, path]) =>
    `<div class="nav-folder"><div id="${id}" class="nav-folder-title" data-path="${esc(path)}"${extraAttrs[id] || ''}>` +
    `<div class="nav-folder-collapse-indicator collapse-icon"><svg class="svg-icon"></svg></div>` +
    `<div class="nav-folder-title-content">${esc(path.split('/').pop())}</div></div></div>`).join('\n');
  const files = FILES.map(([id, path]) =>
    `<div class="nav-file"><div id="${id}" class="nav-file-title" data-path="${esc(path)}">` +
    `<div class="nav-file-title-content">${esc(path.split('/').pop())}</div></div></div>`).join('\n');
  const ids = JSON.stringify([...TREE.map((t) => t[0]), ...FILES.map((f) => f[0])]);

  return `<!doctype html><html><head><style>
  * { box-sizing: border-box; }
  body { margin: 0; width: 900px; --nav-item-size: 14px; }
${themeCss}
  </style></head><body class="${room}">
  <div class="workspace-leaf-content" data-type="file-explorer">
    <div class="nav-files-container"><div class="tree-item nav-folder mod-root"><div class="nav-folder-children">
${folders}
${files}
    </div></div></div>
  </div>
  <pre id="out"></pre>
  <script>
  const out = {};
  for (const id of ${ids}) {
    const el = document.getElementById(id);
    const cs = getComputedStyle(el);
    const content = el.querySelector('.nav-folder-title-content, .nav-file-title-content');
    const ccs = getComputedStyle(content);
    const before = getComputedStyle(content, '::before');
    const after = getComputedStyle(content, '::after');
    const arrow = el.querySelector('.collapse-icon');
    const mask = (s) => {
      const v = s.maskImage !== 'none' ? s.maskImage : s.webkitMaskImage;
      if (!v || v === 'none') return 'none';
      /* a 1KB data URI is not a readable diff; the hash is */
      let h = 0; for (let i = 0; i < v.length; i++) h = (h * 31 + v.charCodeAt(i)) | 0;
      return 'svg#' + (h >>> 0).toString(16) + ':' + v.length;
    };
    out[id] = {
      /* --room-tone is the per-room resolved colour from 1.5.0 on; 1.4.0 set
         --room-color directly per room. Reading tone-then-color keeps the
         1.4.0 baseline comparable. */
      roomColor: (cs.getPropertyValue('--room-tone').trim() || cs.getPropertyValue('--room-color').trim()),
      borderLeft: cs.borderLeftWidth + ' ' + cs.borderLeftStyle + ' ' + cs.borderLeftColor,
      background: cs.backgroundColor,
      backgroundImage: cs.backgroundImage,
      opacity: cs.opacity,
      arrow: arrow ? getComputedStyle(arrow).display : 'n/a',
      textSize: ccs.fontSize,
      textColor: ccs.color,
      textDisplay: ccs.display,
      before: before.content === 'none' ? 'none' : {
        w: before.width, h: before.height, mr: before.marginRight,
        bg: before.backgroundColor, mask: mask(before),
      },
      after: after.content === 'none' || after.content === 'normal' ? 'none' : {
        content: after.content, color: after.color, size: after.fontSize, weight: after.fontWeight,
      },
    };
  }
  document.getElementById('out').textContent = JSON.stringify(out);
  </script></body></html>`;
}

const dir = mkdtempSync(join(tmpdir(), 'inkline-rooms-'));
let shot = 0;

export function measure(themeCss, room = 'theme-dark', extraAttrs = {}) {
  const file = join(dir, `r${shot++}.html`);
  writeFileSync(file, fixture(themeCss, room, extraAttrs));
  const dom = dumpDom(file, ['--hide-scrollbars']);
  const m = dom.match(/<pre id="out">([^<]*)<\/pre>/);
  if (!m) throw new Error('the fixture produced no measurement');
  return JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
}

export function measureBoth(themeCss) {
  return { ink: measure(themeCss, 'theme-dark'), paper: measure(themeCss, 'theme-light') };
}

if (process.argv.includes('--record')) {
  const css = readFileSync(resolve(repo, 'theme.css'), 'utf8');
  const result = measureBoth(css);
  writeFileSync(BASELINE, JSON.stringify(result, null, 1) + '\n');
  console.log(`recorded ${Object.keys(result.ink).length} probes x 2 rooms -> ${BASELINE}`);
}
