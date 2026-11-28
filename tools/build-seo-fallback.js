/* Injects a static, crawler-readable copy of the JS-rendered sections into the HTML pages.
   Source of truth stays assets/js/data.js. JS replaces these blocks on load (innerHTML), and CSS
   hides them when JS is on (.js .seo-fb), so visitors see no change.
   Re-run after editing data.js:  node tools/build-seo-fallback.js            */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

global.window = global;
eval(fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8') + '; global.__D = (typeof PORTFOLIO !== "undefined") ? PORTFOLIO : window.PORTFOLIO;');
const D = global.__D;

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const STATUS = { completed: 'Completed', ongoing: 'In progress', experimental: 'Experimental', academic: 'Academic' };
const statusOf = (p) => p.status || (p.cat === 'python' || p.cat === 'java' ? 'academic' : 'completed');

const html = {
  skills: () => '<div class="seo-fb">' + D.skills.map((g) =>
    '<h3>' + esc(g.title) + '</h3><p>' + g.items.map((i) => esc(i[1])).join(', ') + '</p>').join('') + '</div>',

  projects: () => '<div class="seo-fb">' + D.projects.map((p) =>
    '<article><h3>' + esc(p.title) + ' (' + STATUS[statusOf(p)] + ')</h3><p>' + esc(p.desc) + '</p>' +
    (p.role ? '<p><strong>Role:</strong> ' + esc(p.role) + (p.result ? ' · <strong>Result:</strong> ' + esc(p.result) : '') + '</p>' : '') +
    '<p><strong>Tech:</strong> ' + p.tech.map(esc).join(', ') + '</p></article>').join('') +
    '<p>More code on <a href="https://github.com/PinjariMurthujavali">github.com/PinjariMurthujavali</a>.</p></div>',

  modules: () => '<div class="seo-fb">' + D.modules.map((m) =>
    '<article><h3>' + esc(m.title) + '</h3><p>' + esc(m.plain) + '</p><ul>' + m.built.map((b) => '<li>' + esc(b) + '</li>').join('') + '</ul></article>').join('') + '</div>',

  cases: () => '<div class="seo-fb">' + D.cases.map((c) =>
    '<article><h3>' + esc(c.title) + ' · ' + esc(c.tag) + ' (' + (STATUS[c.status] || esc(c.status)) + ')</h3>' +
    '<p>' + esc(c.overview) + '</p><p><strong>Problem:</strong> ' + esc(c.problem) + '</p>' +
    '<p><strong>My contribution:</strong> ' + esc(c.contrib) + '</p><p><strong>Impact:</strong> ' + esc(c.impact) + '</p>' +
    '<p><strong>Tech:</strong> ' + c.tech.map(esc).join(', ') + '</p></article>').join('') + '</div>',

  certs: (tag) => {
    const items = D.certs.map((c) => esc(c[1]) + ' — ' + esc(c[2]) + ' (' + esc(c[3]) + ')');
    return tag === 'ul'
      ? items.map((t) => '<li class="seo-fb">' + t + '</li>').join('')
      : '<ul class="seo-fb">' + items.map((t) => '<li>' + t + '</li>').join('') + '</ul>';
  }
};

const targets = [
  { file: 'index.html', id: 'skillsGrid', kind: 'skills' },
  { file: 'index.html', id: 'projGrid', kind: 'projects' },
  { file: 'index.html', id: 'modGrid', kind: 'modules' },
  { file: 'index.html', id: 'caseList', kind: 'cases' },
  { file: 'index.html', id: 'certGrid', kind: 'certs' },
  { file: 'case-studies.html', id: 'caseList', kind: 'cases' },
  { file: 'journey.html', id: 'certGrid', kind: 'certs' }
];

const cache = {};
for (const t of targets) {
  const p = path.join(root, t.file);
  let src = cache[p] || fs.readFileSync(p, 'utf8');
  const nl = src.includes('\r\n') ? '\r\n' : '\n';
  const open = new RegExp('<(div|ul)\\b[^>]*\\bid="' + t.id + '"[^>]*>');
  const m = open.exec(src);
  if (!m) throw new Error(t.file + ': #' + t.id + ' not found');
  const tag = m[1], start = m.index + m[0].length;
  const S = '<!--SEO:' + t.id + ':START-->', E = '<!--SEO:' + t.id + ':END-->';
  let from = start, to;
  const si = src.indexOf(S, start), ei = src.indexOf(E, start);
  if (si === start && ei > si) { to = ei + E.length; }          // markers already there: replace between them
  else { to = src.indexOf('</' + tag + '>', start); }            // first run: replace old (noscript/empty) inner
  if (to < 0) throw new Error(t.file + ': closing tag for #' + t.id + ' not found');
  const block = S + html[t.kind](tag) + E;
  src = src.slice(0, from) + block + src.slice(to);
  cache[p] = src;
  console.log(t.file.padEnd(18), '#' + t.id.padEnd(11), kindCount(t.kind));
}
function kindCount(k) { return k === 'skills' ? D.skills.length + ' groups' : k === 'projects' ? D.projects.length + ' projects' : k === 'modules' ? D.modules.length + ' modules' : k === 'cases' ? D.cases.length + ' case studies' : D.certs.length + ' certs'; }
for (const p in cache) fs.writeFileSync(p, cache[p]);
