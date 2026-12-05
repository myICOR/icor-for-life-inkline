/* The plugin kit (2.1.0): src/68-kit.css, shipped in theme.css and on its own
 * as kit/ik-kit.css for the plugins to bundle.
 *
 * The kit is only worth having if it holds INKLINER's rules for every plugin
 * that copies it, with or without the theme. So this gate reads the source and
 * fails on:
 *   - a token read without a fallback (a plugin under another theme would draw
 *     nothing where the token is missing);
 *   - a hex colour (colour comes from tokens);
 *   - a font size off the scale (12 / 13.5 / 15 / 22 through --ik-t-*, and the
 *     key's own 11 px);
 *   - the marker anywhere but the marker button and the keyboard ring;
 *   - a token the theme does not define in both rooms.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const kit = readFileSync(join(ROOT, 'src', '68-kit.css'), 'utf8');
const theme = readFileSync(join(ROOT, 'src', '10-theme.css'), 'utf8') + readFileSync(join(ROOT, 'src', '15-inkliner.css'), 'utf8');
const body = kit.replace(/\/\*[\s\S]*?\*\//g, '');   // rules only, comments out

/* each rule as [selector, declarations] */
const rules = [...body.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]]);

test('the kit ships as kit/ik-kit.css, byte for byte', () => {
  const out = readFileSync(join(ROOT, 'kit', 'ik-kit.css'), 'utf8');
  assert.ok(out.endsWith(kit), 'kit/ik-kit.css is not src/68-kit.css: run npm run build');
});

test('every token the kit reads has a fallback, so it works without the theme', () => {
  const bare = [...body.matchAll(/var\((--ik-[a-z0-9-]+)\)/g)].map((m) => m[1]).filter((t) => !['--ik-btn-h', '--ik-seg-h', '--ik-seg-pad'].includes(t));   // the kit's own knobs, set on .ik-btn and .ik-seg
  assert.deepEqual(bare, [], `read without a fallback: ${[...new Set(bare)].join(', ')}`);
});

test('no hex colour: colour comes from tokens', () => {
  const hex = [...body.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0]);
  assert.deepEqual(hex, []);
});

test('font sizes stay on the scale', () => {
  const off = [];
  for (const [sel, decl] of rules) {
    for (const m of decl.matchAll(/\bfont(?:-size)?\s*:\s*([^;]+)/g)) {
      const left = m[1]
        .replace(/var\(--ik-t-[a-z]+,\s*[\d.]+px\)/g, 'SIZE')   // a scale token with its fallback
        .replace(/\/\s*[\d.]+(px)?/g, '')                         // the line-height in the shorthand
        .replace(/var\(--[a-z0-9-]+(,[^)]*)?\)/g, '');             // families
      for (const px of left.match(/[\d.]+px/g) || []) if (px !== '11px') off.push(`${sel}: ${m[1].trim()}`);
    }
  }
  assert.deepEqual(off, [], `off the scale:\n  ${off.join('\n  ')}`);
});

test('the marker marks the marker button and the keyboard ring, nothing else', () => {
  const users = rules.filter(([, decl]) => /--ik-marker\b|--interactive-accent\b/.test(decl)).map(([sel]) => sel);
  const allowed = (sel) => /\.ik-btn--marker/.test(sel) || /:focus-visible/.test(sel);
  assert.deepEqual(users.filter((s) => !allowed(s)), []);
});

test('every token the kit reads is defined by the theme', () => {
  const read = new Set([...body.matchAll(/var\((--ik-[a-z0-9-]+)/g)].map((m) => m[1]));
  const local = new Set(['--ik-btn-h', '--ik-seg-h', '--ik-seg-pad']);   // the kit's own knobs
  const missing = [...read].filter((t) => !local.has(t) && !new RegExp(`${t}\\s*:`).test(theme));
  assert.deepEqual(missing, [], `the theme does not define: ${missing.join(', ')}`);
});

test('a shadow token falls back to a shadow, never to none: none inside a list voids the whole box-shadow', () => {
  const bad = rules.filter(([, d]) => /box-shadow:[^;]*var\(--ik-[a-z0-9-]+,\s*none\)[^;]*,/.test(d) || /box-shadow:[^;]*,[^;]*var\(--ik-[a-z0-9-]+,\s*none\)/.test(d)).map(([sel]) => sel);
  assert.deepEqual(bad, []);
});

test('the kit passes the Obsidian directory scanner\'s CSS rules (2.1.2)', () => {
  // @eslint/css, as eslint-plugin-obsidianmd runs it, cannot read var() inside the font shorthand, wants a generic
  // family last, and rejects user-select and resize as not baseline; a plugin bundling the kit would fail review.
  const shorthand = rules.filter(([, d]) => /(^|;)\s*font\s*:/.test(d)).map(([sel]) => sel);
  assert.deepEqual(shorthand, [], 'a font shorthand');
  const noGeneric = rules.filter(([, d]) => /font-family:\s*var\([^;]*\)\s*;/.test(d) && !/font-family:[^;]*,\s*(sans-serif|serif|monospace)\s*;/.test(d)).map(([sel]) => sel);
  assert.deepEqual(noGeneric, [], 'a family without a generic last');
  assert.doesNotMatch(body, /user-select|(^|[\s;{])resize\s*:/, 'user-select or resize');
});
