// Builds one PDF per role from cv-data.js + template.html.
//
//   node cv/build.mjs                  -> all roles
//   node cv/build.mjs frontend         -> one role
//   node cv/build.mjs frontend data-analyst
//   node cv/build.mjs hr               -> the HR-standard CV (cv/hr-standard.html)
//
// PDFs are written to cv/out/. Needs Google Chrome installed.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, 'out');
mkdirSync(outDir, { recursive: true });

// Read the role list straight from cv-data.js.
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(here, 'cv-data.js'), 'utf8'), sandbox);
const roles = sandbox.window.CV_DATA.roles;

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const chrome = chromeCandidates.find((p) => existsSync(p));
if (!chrome) {
  console.error('Google Chrome not found. Set CHROME_PATH to its location.');
  process.exit(1);
}

const asked = process.argv.slice(2);
const wantHr = asked.length === 0 || asked.includes('hr');
const roleArgs = asked.filter((r) => r !== 'hr');
const unknown = roleArgs.filter((r) => !roles[r]);
if (unknown.length) {
  console.error('Unknown role(s): ' + unknown.join(', ') + '\nAvailable: hr, ' + Object.keys(roles).join(', '));
  process.exit(1);
}

const template = pathToFileURL(join(here, 'template.html')).href;
const profileDir = join(tmpdir(), 'cv-build-chrome');

const print = (url, out) =>
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--user-data-dir=${profileDir}`,
    `--print-to-pdf=${out}`,
    url,
  ], { stdio: 'ignore' });

if (wantHr) {
  const out = join(outDir, 'San-Pila-CV.pdf');
  print(pathToFileURL(join(here, 'hr-standard.html')).href, out);
  console.log('✓ ' + out);
}

const keys = asked.length ? roleArgs : Object.keys(roles);
for (const key of keys) {
  const out = join(outDir, `San-Pila-CV-${roles[key].file}.pdf`);
  print(`${template}?role=${key}`, out);
  console.log('✓ ' + out);
}
