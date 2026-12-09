const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

const script = path.join(__dirname, '../scripts/candidate-passage-scan.py');

test('finds cross-source passages in corpus and batch without declaring duplicates', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'passage-scan-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const dir of ['cases', 'evidence']) fs.mkdirSync(path.join(root, dir));
  const passage = 'The distribution technicians used magnetic sensors to locate nineteen non-visible leaks across the water network during the first two months.';
  fs.writeFileSync(path.join(root, 'cases', 'old.md'), `# Heading\n\n${passage} https://one.example/report\n`);
  const first = path.join(root, 'first.md');
  const second = path.join(root, 'second.md');
  fs.writeFileSync(first, `# An unrelated and deliberately long descriptive heading that should not change the matching score\n${passage} https://two.example/other\n\nshort shared header\n`);
  fs.writeFileSync(second, `${passage.replace('nineteen', '19').replace('sensors to locate', 'sensors\nto locate')} https://three.example/article\n`);
  const result = spawnSync('python3', [script, '--root', root, first, second, first], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.candidate_files, 2);
  assert.equal(report.corpus_files_scanned, 1);
  assert.equal(report.matches.length, 3);
  assert.equal(report.matches[0].other_line, 3);
  assert.equal(report.matches[0].similarity, 1);
  assert.equal(report.matches[2].other, fs.realpathSync(first));
  assert.ok(report.matches.every(match => !('duplicate' in match)));
});

test('missing corpus or candidate fails rather than returning an empty result', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'passage-scan-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const candidate = path.join(root, 'missing.md');
  assert.notEqual(spawnSync('python3', [script, '--root', root, candidate]).status, 0);
  for (const dir of ['cases', 'evidence']) fs.mkdirSync(path.join(root, dir));
  assert.notEqual(spawnSync('python3', [script, '--root', root, candidate]).status, 0);
});

test('does not compare a corpus candidate against itself or short boilerplate', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'passage-scan-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const dir of ['cases', 'evidence']) fs.mkdirSync(path.join(root, dir));
  const candidate = path.join(root, 'cases', 'one.md');
  fs.writeFileSync(candidate, `${'long passage '.repeat(10)}\n\n${'long passage '.repeat(10)}\n\nshort shared header\n`);
  const result = spawnSync('python3', [script, '--root', root, candidate], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout).matches, []);
});

test('finds the matching passage among 2000 corpus files', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'passage-scan-scale-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const dir of ['cases', 'evidence']) fs.mkdirSync(path.join(root, dir));
  for (let i = 0; i < 2000; i++) {
    fs.writeFileSync(path.join(root, 'cases', `${i}.md`), crypto.createHash('sha512').update(String(i)).digest('hex'));
  }
  const passage = 'The maintenance team used multiple independent sensors to investigate a hidden water leak and plan repairs on the affected distribution pipeline.';
  fs.writeFileSync(path.join(root, 'cases', '1500.md'), passage);
  const candidate = path.join(root, 'candidate.md');
  fs.writeFileSync(candidate, passage);
  const result = spawnSync('python3', [script, '--root', root, candidate], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.corpus_files_scanned, 2000);
  assert.equal(report.matches.length, 1);
  assert.equal(report.matches[0].other, fs.realpathSync(path.join(root, 'cases', '1500.md')));
});
