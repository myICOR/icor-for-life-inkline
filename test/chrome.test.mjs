/* The harness itself: every Chrome run has a profile of its own and leaves
   nothing behind, so the gates run side by side and next to an open Chrome. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdtempSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { chromeArgs, dumpDom } from './chrome.mjs';

test('every run names its own profile, so runs never share a lock', () => {
  const a = chromeArgs('/tmp/p1', '/tmp/f.html');
  const b = chromeArgs('/tmp/p2', '/tmp/f.html', ['--hide-scrollbars']);
  assert.ok(a.includes('--user-data-dir=/tmp/p1'));
  assert.ok(b.includes('--user-data-dir=/tmp/p2'));
  assert.ok(b.includes('--hide-scrollbars'));
  assert.equal(a.at(-1), 'file:///tmp/f.html');
  assert.ok(a.includes('--dump-dom'));
});

test('a render returns the page after its script ran, and removes its profile', () => {
  const dir = mkdtempSync(join(tmpdir(), 'inkline-chrome-check-'));
  const file = join(dir, 'page.html');
  writeFileSync(file, '<!doctype html><html><body><pre id="out"></pre>'
    + '<script>document.getElementById("out").textContent = "ran"</script></body></html>');
  const profiles = join(dir, 'profiles');
  mkdirSync(profiles);
  const dom = dumpDom(file, [], { tmp: profiles });
  assert.match(dom, /<pre id="out">ran<\/pre>/);
  assert.deepEqual(readdirSync(profiles), [], 'the run left its profile behind');
});
