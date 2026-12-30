// Builds editable Word (.docx) CVs from the same pages as the PDFs.
//
//   node cv/build-docx.mjs                    -> HR CV + Product Owner CV
//   node cv/build-docx.mjs hr frontend        -> any of: hr, or a role name from cv-data.js
//
// How it works: Chrome renders the CV page (hr-standard.html or template.html?role=...),
// then this script turns that page into a Word document. Edit the content in
// hr-standard.html / cv-data.js, not in the .docx, so PDF and Word stay the same.
// Files are written to cv/out/. Needs Google Chrome.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import vm from 'node:vm';
import {
  AlignmentType, BorderStyle, Document, ImageRun, LevelFormat, Packer, Paragraph, Table, TableCell,
  TableLayoutType, TableRow, TabStopType, TextRun, WidthType,
} from 'docx';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, 'out');
mkdirSync(outDir, { recursive: true });

const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(here, 'cv-data.js'), 'utf8'), sandbox);
const roles = sandbox.window.CV_DATA.roles;

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean).find((p) => existsSync(p));
if (!chrome) {
  console.error('Google Chrome not found. Set CHROME_PATH to its location.');
  process.exit(1);
}

// ---------- page layout (A4, matching the PDFs) ----------
const FONT = 'Arial';
const BODY = 19; // half-points: 9.5 pt
const GREEN = '0F766E';
const DARK = '0F172A';
const GREY = '475569';
const PAGE_W = 11906; // A4 width, DXA
const MARGIN = 820; // ~14.5 mm
const CONTENT_W = PAGE_W - 2 * MARGIN;

// ---------- tiny HTML parser (Chrome's output is well-formed) ----------
const VOID = new Set(['img', 'br', 'meta', 'link', 'input', 'hr', 'source']);
function parse(html) {
  html = html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  const root = { tag: 'root', attrs: {}, children: [] };
  const stack = [root];
  const re = /<\/?([a-zA-Z0-9]+)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*\/?>|[^<]+/g;
  let m;
  while ((m = re.exec(html))) {
    const tok = m[0];
    if (tok[0] !== '<') {
      stack[stack.length - 1].children.push({ text: decode(tok) });
    } else if (tok[1] === '/') {
      const tag = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break; }
    } else {
      const node = { tag: m[1].toLowerCase(), attrs: {}, children: [] };
      for (const a of (m[2] || '').matchAll(/([^\s=]+)(?:="([^"]*)")?/g)) node.attrs[a[1]] = decode(a[2] ?? '');
      stack[stack.length - 1].children.push(node);
      if (!VOID.has(node.tag)) stack.push(node);
    }
  }
  return root;
}
function decode(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&amp;/g, '&');
}
const cls = (n) => (n.attrs?.class || '').split(/\s+/);
const has = (n, c) => cls(n).includes(c);
const els = (n) => (n.children || []).filter((c) => c.tag);
const text = (n) => (n.text != null ? n.text : (n.children || []).map(text).join('')).replace(/\s+/g, ' ');
const find = (n, pred) => {
  if (n.tag && pred(n)) return n;
  for (const c of n.children || []) { const f = find(c, pred); if (f) return f; }
  return null;
};

// Inline content -> TextRuns (keeps bold, italic and line breaks).
function runs(node, style = {}) {
  const out = [];
  const walk = (n, st) => {
    if (n.text != null) {
      const t = n.text.replace(/\s+/g, ' ');
      if (t) out.push(new TextRun({ text: t, font: FONT, size: st.size || BODY, bold: st.bold, italics: st.italics, color: st.color }));
      return;
    }
    if (n.tag === 'br') { out.push(new TextRun({ break: 1 })); return; }
    const next = { ...st };
    if (['b', 'strong', 'dt'].includes(n.tag) || has(n, 'role')) next.bold = true;
    if (n.tag === 'em' || n.tag === 'i') next.italics = true;
    (n.children || []).forEach((c) => walk(c, next));
  };
  walk(node, style);
  // trim leading/trailing spaces
  return out;
}

const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const NO_BORDERS = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER, insideHorizontal: NO_BORDER, insideVertical: NO_BORDER };

const para = (children, opts = {}) => new Paragraph({ children, spacing: { after: 40, line: 264 }, ...opts });

function heading(t) {
  return new Paragraph({
    children: [new TextRun({ text: t.toUpperCase(), font: FONT, size: 21, bold: true, color: GREEN, characterSpacing: 20 })],
    spacing: { before: 200, after: 80 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1', space: 2 } },
  });
}

// Left text + right-aligned date on one line.
function leftRight(leftRuns, right, opts = {}) {
  const children = [...leftRuns];
  // A normal right tab stop: works in Word, Google Docs, LibreOffice and Pages.
  if (right) children.push(new TextRun({ text: '\t' + right, font: FONT, size: BODY, color: GREY, bold: opts.boldRight }));
  return new Paragraph({
    children,
    tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
    spacing: { before: opts.before ?? 0, after: 30 },
    keepNext: true,
  });
}

function twoColTable(rows, firstW) {
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: [firstW, CONTENT_W - firstW],
    borders: NO_BORDERS,
    layout: TableLayoutType.FIXED,
    rows: rows.map(([a, b]) => new TableRow({
      cantSplit: true,
      children: [
        new TableCell({ width: { size: firstW, type: WidthType.DXA }, borders: NO_BORDERS, children: [para(a)] }),
        new TableCell({ width: { size: CONTENT_W - firstW, type: WidthType.DXA }, borders: NO_BORDERS, children: [para(b)] }),
      ],
    })),
  });
}

// ---------- page -> Word blocks ----------
function convert(body, baseDir) {
  const blocks = [];
  const bullet = (n) => new Paragraph({ children: runs(n), numbering: { reference: 'bullets', level: 0 }, spacing: { after: 30, line: 264 } });

  function headerBlock(header) {
    const left = [];
    let photo = null;
    const walk = (n) => {
      for (const c of els(n)) {
        if (c.tag === 'h1') left.push(para([new TextRun({ text: text(c).trim(), font: FONT, size: 44, bold: true, color: DARK })], { spacing: { after: 40 } }));
        else if (has(c, 'title')) left.push(para([new TextRun({ text: text(c).trim(), font: FONT, size: 23, bold: true, color: GREEN })], { spacing: { after: 100 } }));
        else if (has(c, 'contact')) {
          const kids = els(c);
          if (kids.some((k) => k.tag === 'b')) {
            for (let i = 0; i < kids.length; i += 2) {
              left.push(para([
                new TextRun({ text: text(kids[i]).trim() + ':  ', font: FONT, size: BODY, bold: true, color: DARK }),
                new TextRun({ text: text(kids[i + 1] || {}).trim(), font: FONT, size: BODY, color: '334155' }),
              ], { spacing: { after: 20 } }));
            }
          } else {
            left.push(para([new TextRun({ text: kids.map((k) => text(k).trim()).join('  ·  '), font: FONT, size: BODY, color: GREY })]));
          }
        } else if (c.tag === 'img') photo = c;
        else walk(c);
      }
    };
    walk(header);
    if (!photo) return left;
    const imgPath = resolve(baseDir, photo.attrs.src);
    const photoW = 1700; // DXA ~30 mm
    return [new Table({
      width: { size: CONTENT_W, type: WidthType.DXA },
      columnWidths: [CONTENT_W - photoW, photoW],
      borders: NO_BORDERS,
    layout: TableLayoutType.FIXED,
      rows: [new TableRow({ children: [
        new TableCell({ width: { size: CONTENT_W - photoW, type: WidthType.DXA }, borders: NO_BORDERS, children: left }),
        new TableCell({ width: { size: photoW, type: WidthType.DXA }, borders: NO_BORDERS, children: [
          new Paragraph({ alignment: AlignmentType.RIGHT, children: [new ImageRun({ type: 'png', data: readFileSync(imgPath), transformation: { width: 108, height: 136 } })] }),
        ] }),
      ] })],
    })];
  }

  function job(n) {
    for (const c of els(n)) {
      if (has(c, 'job-head')) {
        const [l, r] = els(c);
        const left = [];
        for (const part of l.children) {
          if (part.text != null) left.push(new TextRun({ text: part.text.replace(/\s+/g, ' '), font: FONT, size: BODY, color: GREY }));
          else left.push(new TextRun({ text: text(part), font: FONT, size: has(part, 'role') ? 21 : BODY, bold: true, color: has(part, 'role') ? DARK : '334155' }));
        }
        blocks.push(leftRight(left, r ? text(r).trim() : '', { before: 120, boldRight: true }));
      } else if (has(c, 'note')) {
        blocks.push(para(runs(c, { italics: true, color: GREY }), { keepNext: true }));
      } else if (c.tag === 'h3') {
        blocks.push(para([new TextRun({ text: text(c).trim().toUpperCase(), font: FONT, size: 17, bold: true, color: GREY })], { spacing: { before: 60, after: 20 }, keepNext: true }));
      } else if (c.tag === 'ul') {
        els(c).forEach((li) => blocks.push(bullet(li)));
      }
    }
  }

  function tableBlock(t) {
    const rows = [];
    for (const tr of findAll(t, (x) => x.tag === 'tr')) {
      const tds = els(tr);
      if (tds.length === 2 && has(tds[0], 'k')) rows.push(['kv', tds]);
      else rows.push(['dated', tds]);
    }
    if (rows.every((r) => r[0] === 'kv')) {
      blocks.push(twoColTable(rows.map(([, tds]) => [runs(tds[0], { bold: true }), runs(tds[1])]), 2300));
      return;
    }
    for (const [, tds] of rows) {
      const main = tds[0];
      const date = tds.find((d) => has(d, 'd'));
      // first line (before <br>) on the left, date on the right; rest below
      const kids = main.children;
      const br = kids.findIndex((k) => k.tag === 'br');
      const first = { children: br >= 0 ? kids.slice(0, br) : kids };
      const rest = br >= 0 ? { children: kids.slice(br + 1) } : null;
      blocks.push(leftRight(runs(first), date ? text(date).trim() : '', { before: 40 }));
      if (rest) blocks.push(para(runs(rest)));
    }
  }

  function item(n) {
    const head = els(n).find((c) => has(c, 'head'));
    if (head) {
      const parts = els(head);
      const right = parts.length > 1 ? text(parts[parts.length - 1]).trim() : '';
      const leftNode = { children: parts.length > 1 ? head.children.filter((c) => c !== parts[parts.length - 1]) : head.children };
      blocks.push(leftRight(runs(leftNode, { bold: parts[0]?.tag === 'b' }), right, { before: 40 }));
      const rest = { children: n.children.filter((c) => c !== head) };
      if (text(rest).trim()) blocks.push(para(runs(rest)));
    } else {
      blocks.push(para(runs(n)));
    }
  }

  function walk(n) {
    for (const c of els(n)) {
      if (c.tag === 'header') blocks.push(...headerBlock(c));
      else if (c.tag === 'h2') blocks.push(heading(text(c).trim()));
      else if (has(c, 'info')) {
        const pairs = els(c).map((d) => { const [k] = els(d); return [k ? text(k).trim() : '', text(d).replace(k ? text(k) : '', '').trim()]; });
        const rows = [];
        for (let i = 0; i < pairs.length; i += 2) rows.push([pairs[i], pairs[i + 1]]);
        const w = CONTENT_W / 2;
        blocks.push(new Table({
          width: { size: CONTENT_W, type: WidthType.DXA },
          columnWidths: [1500, w - 1500, 1500, w - 1500],
          borders: NO_BORDERS,
    layout: TableLayoutType.FIXED,
          rows: rows.map((r) => new TableRow({ children: r.flatMap((p) => [
            new TableCell({ width: { size: 1500, type: WidthType.DXA }, borders: NO_BORDERS, children: [para([new TextRun({ text: p ? p[0] : '', font: FONT, size: BODY, color: GREY })])] }),
            new TableCell({ width: { size: w - 1500, type: WidthType.DXA }, borders: NO_BORDERS, children: [para([new TextRun({ text: p ? p[1] : '', font: FONT, size: BODY })])] }),
          ]) })),
        }));
      } else if (has(c, 'job')) job(c);
      else if (has(c, 'skills') && c.tag === 'dl') {
        const kids = els(c);
        const rows = [];
        for (let i = 0; i < kids.length; i += 2) rows.push([runs(kids[i], { bold: true }), runs(kids[i + 1])]);
        blocks.push(twoColTable(rows, 2100));
      } else if (c.tag === 'table') tableBlock(c);
      else if (has(c, 'item')) item(c);
      else if (c.tag === 'ul') els(c).forEach((li) => blocks.push(bullet(li)));
      else if (c.tag === 'p') blocks.push(para(runs(c), { spacing: { after: 60, line: 264 } }));
      else walk(c);
    }
  }
  walk(body);
  return blocks;
}
function findAll(n, pred, acc = []) {
  if (n.tag && pred(n)) acc.push(n);
  for (const c of n.children || []) findAll(c, pred, acc);
  return acc;
}

async function build(url, baseDir, outFile) {
  const html = execFileSync(chrome, [
    '--headless=new', '--disable-gpu', `--user-data-dir=${join(tmpdir(), 'cv-build-chrome')}`,
    '--virtual-time-budget=3000', '--dump-dom', url,
  ], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
  const body = find(parse(html), (n) => n.tag === 'body');
  const doc = new Document({
    creator: 'San Pila',
    title: 'San Pila - CV',
    styles: { default: { document: { run: { font: FONT, size: BODY } } } },
    numbering: { config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 220 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: 680, bottom: 680, left: MARGIN, right: MARGIN } } },
      children: convert(body, baseDir),
    }],
  });
  writeFileSync(outFile, await Packer.toBuffer(doc));
  console.log('✓ ' + outFile);
}

const asked = process.argv.slice(2);
const targets = asked.length ? asked : ['hr', 'product-owner'];
for (const t of targets) {
  if (t === 'hr') {
    await build(pathToFileURL(join(here, 'hr-standard.html')).href, here, join(outDir, 'San-Pila-CV.docx'));
  } else if (roles[t]) {
    await build(pathToFileURL(join(here, 'template.html')).href + '?role=' + t, here, join(outDir, `San-Pila-CV-${roles[t].file}.docx`));
  } else {
    console.error(`Unknown CV "${t}". Use: hr, ${Object.keys(roles).join(', ')}`);
    process.exit(1);
  }
}
