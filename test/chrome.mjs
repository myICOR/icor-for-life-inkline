/* The one way the tests run Chrome: headless, dumping the DOM of a fixture
   after its page script has measured computed style.

   Every run gets its own throwaway profile (--user-data-dir). Without one,
   current Chrome (158 on macOS) puts every headless run in the same default
   profile: the runs node --test starts side by side then wait on each other's
   profile lock, the teardown watchdog fires, and Chrome exits 2 after it has
   already printed the DOM, so execFileSync throws "Command failed" and every
   gate fails at once. A private profile also keeps the runs clear of the
   member's own Chrome, which may be open while the suite runs.

   `--headless` is the current headless mode in Chrome 132 and later (the old
   mode moved to chrome-headless-shell) and the old mode in older builds; both
   lay out and dump the same DOM. */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export const CHROME = process.env.CHROME_BIN
  || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/* A run that has not finished in this time is stuck, not slow. */
const TIMEOUT_MS = Number(process.env.CHROME_TIMEOUT_MS) || 90_000;

export function chromeArgs(profile, file, extra = []) {
  return [
    '--headless', '--disable-gpu', '--no-sandbox',
    `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--use-mock-keychain', '--password-store=basic',
    ...extra,
    '--virtual-time-budget=2000', '--dump-dom', `file://${file}`,
  ];
}

/* Render `file` and return the DOM Chrome printed. Throws when Chrome could
   not run or printed no whole document. The profile goes under `tmp`. */
export function dumpDom(file, extra = [], { tmp = tmpdir() } = {}) {
  const profile = mkdtempSync(join(tmp, 'inkline-chrome-'));
  try {
    return execFileSync(CHROME, chromeArgs(profile, file, extra), {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: 64 * 1024 * 1024, timeout: TIMEOUT_MS,
    });
  } catch (e) {
    /* Chrome can fail its own teardown after the DOM is out; the page is
       still the page. Anything short of a whole document is a real failure. */
    const out = e && typeof e.stdout === 'string' ? e.stdout : '';
    if (/<\/html>\s*$/.test(out)) return out;
    throw e;
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
}
