const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const script = path.join(__dirname, '../scripts/candidate-source-scan.py');

test('batch scan reports traceable source matches without declaring duplicates', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'candidate-scan-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  fs.writeFileSync(path.join(root, 'cases', 'one.md'), 'Source: https://twitter.com/alice/status/123?utm_source=mail\n');
  fs.writeFileSync(path.join(root, 'evidence', 'two.md'), 'https://example.org/doc?id=1\nhttps://example.org/search?q=+\n');
  const candidate = path.join(root, 'batch.md');
  fs.writeFileSync(candidate, [
    '[post](https://x.com/alice/status/123#reply)',
    'https://example.org/doc?id=1&gclid=abc',
    'https://example.org/doc?id=2',
    'https://example.org/doc/?id=1',
    'https://example.org/search?q=%20',
  ].join('\n'));
  const run = spawnSync('python3', [script, '--root', root, candidate], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  const report = JSON.parse(run.stdout);
  assert.equal(report.corpus_files_scanned, 2);
  assert.equal(report.candidate_url_occurrences, 5);
  assert.equal(report.matched_occurrences, 2);
  assert.equal(report.results[0].matches[0].path, 'cases/one.md');
  assert.equal(report.results[0].matches[0].line, 1);
  assert.equal(report.results[1].matches[0].path, 'evidence/two.md');
  assert.deepEqual(report.results[2].matches, []);
  assert.deepEqual(report.results[3].matches, []);
  assert.deepEqual(report.results[4].matches, []);
  assert.equal('qualified' in report.results[0], false);
});

test('compares candidate batches and case IDs without treating a repeated file as a collision', (t) => {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'candidate-cross-')));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const dir of ['base/cases', 'base/evidence', 'a', 'b']) {
    fs.mkdirSync(path.join(root, dir), { recursive: true });
  }
  const base = path.join(root, 'base');
  const old = path.join(base, 'cases', '001-old.md');
  const first = path.join(root, 'a/001-new.md');
  const second = path.join(root, 'b/002-other.md');
  fs.writeFileSync(old, 'https://example.org/original\n');
  fs.writeFileSync(first, 'https://example.org/shared?utm_source=one\n');
  fs.writeFileSync(second, 'https://example.org/shared\nhttps://example.org/unrelated\n');
  const run = spawnSync('python3', [script, '--root', base, first, second, first], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  const report = JSON.parse(run.stdout);
  assert.deepEqual(report.case_id_collisions, [{ id: 1, paths: [first, old].sort() }]);
  assert.deepEqual(report.candidate_url_groups, [{ occurrences: [
    { path: first, line: 1, url: 'https://example.org/shared?utm_source=one' },
    { path: second, line: 1, url: 'https://example.org/shared' },
  ] }]);
});

test('a single intake file exposes repeated sources with actionable line numbers', (t) => {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'candidate-one-batch-')));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  fs.writeFileSync(path.join(root, 'cases', '001-existing.md'), 'https://example.org/shared\n');
  const batch = path.join(root, 'batch.md');
  fs.writeFileSync(batch, 'https://example.org/shared?utm_source=one\nhttps://example.org/shared\nhttps://example.org/unique\n');
  const run = spawnSync('python3', [script, '--root', root, batch], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  const report = JSON.parse(run.stdout);
  assert.deepEqual(report.candidate_url_groups, [{ occurrences: [
    { path: batch, line: 1, url: 'https://example.org/shared?utm_source=one' },
    { path: batch, line: 2, url: 'https://example.org/shared' },
  ] }]);
  assert.equal(report.results[0].matches[0].path, 'cases/001-existing.md');
  assert.deepEqual(report.results[2].matches, []);
});

test('large intake identifies repeated source without losing distinct candidates', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'candidate-large-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  const batch = path.join(root, 'batch.md');
  const urls = Array.from({ length: 2000 }, (_, i) => `https://example.org/${i}`);
  urls[1999] = urls[0];
  fs.writeFileSync(batch, urls.join('\n'));
  const run = spawnSync('python3', [script, '--root', root, batch], { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 });
  assert.equal(run.status, 0, run.stderr);
  const report = JSON.parse(run.stdout);
  assert.equal(report.candidate_url_occurrences, 2000);
  assert.deepEqual(report.candidate_url_groups.map((group) => group.occurrences.map((item) => item.line)), [[1, 2000]]);
});

test('balanced parentheses retain full paths and distinguish different resources', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'candidate-parens-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  const prefix = 'https://example.org/workspace%20(copy)/';
  fs.writeFileSync(path.join(root, 'cases', '001.md'), `[first](${prefix}first.csv)\n`);
  const first = path.join(root, 'candidate.md');
  const second = path.join(root, 'other.md');
  fs.writeFileSync(first, `[same](${prefix}first.csv#table)\n[different](${prefix}second.csv)\n`);
  fs.writeFileSync(second, `[other](${prefix}second.csv?utm_source=mail)\n`);
  const run = spawnSync('python3', [script, '--root', root, first, second], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  const report = JSON.parse(run.stdout);
  assert.equal(report.results[0].url, `${prefix}first.csv#table`);
  assert.equal(report.results[0].matches[0].url, `${prefix}first.csv`);
  assert.deepEqual(report.results[1].matches, []);
  assert.deepEqual(report.candidate_url_groups[0].occurrences.map((entry) => entry.url),
    [`${prefix}second.csv`, `${prefix}second.csv?utm_source=mail`]);
});

test('ambiguous parenthesis syntax is not reported as a truncated match', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'candidate-ambiguous-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  fs.writeFileSync(path.join(root, 'cases', '001.md'), 'https://example.org/a(foo)\n');
  const candidate = path.join(root, 'candidate.md');
  for (const url of ['https://example.org/a(foo))bar', 'https://example.org/a(foo)):bar', 'https://example.org/a(foo)))bar', 'https://example.org/a(foo(nested))tail']) {
    fs.writeFileSync(candidate, url);
    const run = spawnSync('python3', [script, '--root', root, candidate], { encoding: 'utf8' });
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /ambiguous URL parentheses.*candidate\.md:1/);
    assert.equal(run.stdout, '');
  }
  fs.writeFileSync(candidate, '[source](https://example.org/a(foo))2026');
  const markdown = spawnSync('python3', [script, '--root', root, candidate], { encoding: 'utf8' });
  assert.equal(markdown.status, 0, markdown.stderr);
  assert.equal(JSON.parse(markdown.stdout).results[0].url, 'https://example.org/a(foo)');
});

test('missing corpus and unreadable inputs fail instead of reporting no matches', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'candidate-scan-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  assert.notEqual(spawnSync('python3', [script, '--root', root, 'missing']).status, 0);
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  assert.notEqual(spawnSync('python3', [script, '--root', root, 'missing']).status, 0);
});
