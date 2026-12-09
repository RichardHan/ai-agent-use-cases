const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const script = path.join(__dirname, '../scripts/candidate-triage.py');

test('joins source and passage evidence for both candidate files without declaring a verdict', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'triage-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  fs.writeFileSync(path.join(root, 'cases', '001-existing.md'), 'https://example.com/case\n');
  const a = path.join(root, '001-first.md');
  const b = path.join(root, 'second.md');
  const text = 'The utility field team investigated the reported leakage and sent technicians to inspect each location after analysis.';
  fs.writeFileSync(a, `https://example.com/case?utm_source=mail\n\n${text}\n`);
  fs.writeFileSync(b, `https://example.com/case\n\n${text}\n`);
  const run = spawnSync('python3', [script, '--root', root, a, b, a], {encoding: 'utf8'});
  assert.equal(run.status, 0, run.stderr);
  const report = JSON.parse(run.stdout);
  assert.equal(report.candidates.length, 2);
  assert.equal(report.candidates[0].urls[0].matches[0].path, 'cases/001-existing.md');
  assert.equal(report.candidates[0].urls[0].matches[0].line, 1);
  assert.equal(report.candidates[0].passage_matches[0].other, fs.realpathSync(a));
  assert.deepEqual(report.candidates[0].passage_matches, report.candidates[1].passage_matches);
  assert.equal(report.candidate_url_groups[0].occurrences.length, 2);
  assert.equal(report.case_id_collisions[0].id, 1);
  assert.match(report.scope, /no URL availability/);
});

test('missing input fails without a misleading empty report', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'triage-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  const run = spawnSync('python3', [script, '--root', root, path.join(root, 'missing')], {encoding: 'utf8'});
  assert.notEqual(run.status, 0);
  assert.equal(run.stdout, '');
});

test('a candidate already in the corpus does not match its own source', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'triage-self-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'cases'));
  fs.mkdirSync(path.join(root, 'evidence'));
  const candidate = path.join(root, 'cases', '001-existing.md');
  fs.writeFileSync(candidate, 'https://example.com/case\n');
  fs.writeFileSync(path.join(root, 'evidence', 'other.md'), 'https://example.com/case\n');
  const run = spawnSync('python3', [script, '--root', root, candidate], {encoding: 'utf8'});
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(JSON.parse(run.stdout).candidates[0].urls[0].matches.map(m => m.path), ['evidence/other.md']);
});
