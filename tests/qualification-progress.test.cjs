'use strict';
const {hash} = require('node:crypto');
const {spawnSync} = require('node:child_process');
const {existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync} = require('node:fs');
const {tmpdir} = require('node:os');
const {join} = require('node:path');
const assert = require('node:assert/strict');
const test = require('node:test');

const repo = join(__dirname, '..');
const audit = 'sources/audit.md';
const source = 'https://example.com/report';

function run(root, ...args) {
  return spawnSync('python3', [join(repo, 'scripts', 'qualification-progress.py'), '--root', root, ...args], {
    encoding: 'utf8',
    maxBuffer: 4 * 1024 * 1024,
  });
}

function git(root, ...args) {
  const result = spawnSync('git', args, {cwd: root, encoding: 'utf8'});
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}

function pinSnapshot(root, caseFiles, renames = {}) {
  git(root, 'init', '-q');
  git(root, 'add', 'cases');
  git(root, '-c', 'user.name=QA', '-c', 'user.email=qa@example.com', '-c', 'commit.gpgsign=false',
    'commit', '-qm', 'Snapshot');
  const settings = join(root, 'docs/qualification/snapshot');
  mkdirSync(settings);
  const revision = git(root, 'rev-parse', 'HEAD');
  writeFileSync(join(settings, 'baseline.json'), JSON.stringify({revision, case_files: caseFiles, renames}));
  return revision;
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'qualification-progress-'));
  t.after(() => rmSync(root, {recursive: true, force: true}));
  for (const folder of ['cases', 'docs/qualification', 'sources']) {
    mkdirSync(join(root, folder), {recursive: true});
  }
  writeFileSync(join(root, 'sources/qualification-audit-2026-10-16.md'), '# Historical audit\n');
  return {
    root,
    writeCase(number, {url = source, decision = 'qualified', missing = false, titleId} = {}) {
      const digits = String(number).padStart(3, '0');
      const id = 'UC-' + digits;
      const markdown = '# ' + (titleId || id) + '：Case\n\n- [Original](' + url + ')\n';
      if (!missing) writeFileSync(join(root, 'cases', digits + '-case.md'), markdown);
      return {
        id, decision, sha256: hash('sha256', markdown), reason: 'Audit finding',
        primary_source: url, source_type: 'original_research', source_line: 3,
      };
    },
    batch(name, decisions, note) {
      note ??= '# Audit note\n' + decisions.map(row =>
        '- [' + row.id + '](../cases/' + row.id.slice(3) + '-case.md)\n').join('');
      writeFileSync(join(root, audit), note);
      const audit_sha256 = hash('sha256', note);
      writeFileSync(join(root, 'docs/qualification', name + '.json'), JSON.stringify({audit, audit_sha256, decisions}));
    },
  };
}

test('the imported factory batch has one record per audited case', () => {
  const result = run(repo);
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.match(report.scope, /incremental ledger only/);
  assert.equal(Object.values(report.counts).reduce((a, b) => a + b) - report.counts.missing, report.case_files);
  const batch = 'docs/qualification/2026-11-24-factory-operations.json';
  const decisions = JSON.parse(readFileSync(join(repo, batch), 'utf8')).decisions;
  const reported = report.cases.filter(row => row.batch === batch);
  assert.deepEqual(reported.map(row => row.id), ['UC-700', 'UC-701', 'UC-702', 'UC-703', 'UC-704', 'UC-705']);
  for (const row of reported) {
    const stored = decisions.find(decision => decision.id === row.id);
    assert.equal(row.decision, stored.decision);
    if (row.path && hash('sha256', readFileSync(join(repo, row.path))) === stored.sha256) {
      const note = join(repo, row.audit);
      const auditMatches = existsSync(note) && row.audit_sha256 === hash('sha256', readFileSync(note));
      assert.equal(row.status, auditMatches ? stored.decision : 'stale');
    }
  }
});

test('only current qualified decisions count, including past 999', t => {
  const f = fixture(t);
  const qualified = f.writeCase(2000);
  const pending = f.writeCase(1, {decision: 'pending'});
  const excluded = f.writeCase(2, {decision: 'excluded'});
  const missing = f.writeCase(3, {missing: true});
  const stale = f.writeCase(4);
  f.writeCase(5);
  writeFileSync(join(f.root, 'cases', '004-case.md'), '# UC-004：Revised\n');
  f.batch('first', [qualified, pending, excluded, missing, stale]);
  const result = run(f.root);
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.case_files, 5);
  assert.deepEqual(report.counts, {excluded: 1, missing: 1, pending: 1, qualified: 1, stale: 1, untracked: 1});
  assert.deepEqual(report.cases.map(row => [row.id, row.status]), [
    ['UC-001', 'pending'], ['UC-002', 'excluded'], ['UC-003', 'missing'],
    ['UC-004', 'stale'], ['UC-005', 'untracked'], ['UC-2000', 'qualified'],
  ]);
  assert.equal(report.cases.at(-1).audit, audit);
  assert.equal(report.cases.find(row => row.id === 'UC-004').stale_reason, 'case_changed');
});

test('repeat decisions and duplicate case IDs fail with no subtotal', t => {
  const f = fixture(t);
  const row = f.writeCase(1);
  f.batch('first', [row]);
  f.batch('second', [row]);
  const duplicateDecision = run(f.root);
  assert.equal(duplicateDecision.status, 1);
  assert.match(duplicateDecision.stderr, /duplicate decision for UC-001/);
  assert.equal(duplicateDecision.stdout, '');
  rmSync(join(f.root, 'docs/qualification/second.json'));
  writeFileSync(join(f.root, 'cases/0001-conflicting.md'), '# Duplicate\n');
  const duplicateCase = run(f.root);
  assert.equal(duplicateCase.status, 1);
  assert.match(duplicateCase.stderr, /duplicate case ID UC-001/);
  assert.equal(duplicateCase.stdout, '');
});

test('normalized primary source collisions and unbound sources fail closed', t => {
  const f = fixture(t);
  const row = f.writeCase(1);
  const shared = f.writeCase(2, {url: source + '?utm_source=social#section'});
  f.batch('first', [row, shared]);
  const duplicateSource = run(f.root);
  assert.equal(duplicateSource.status, 1);
  assert.match(duplicateSource.stderr, /share a qualified primary source/);
  assert.equal(duplicateSource.stdout, '');
  f.batch('first', [{...row, primary_source: source + '/different-page'}]);
  const unbound = run(f.root);
  assert.equal(unbound.status, 1);
  assert.match(unbound.stderr, /primary source is absent/);
  assert.equal(unbound.stdout, '');
  f.batch('first', [{...row, source_line: 1}]);
  const wrongLine = run(f.root);
  assert.equal(wrongLine.status, 1);
  assert.match(wrongLine.stderr, /specified case line/);
});

test('audit text drift or deletion retires its previous subtotal', t => {
  const f = fixture(t);
  f.batch('first', [f.writeCase(1)]);
  writeFileSync(join(f.root, audit), '# Unrelated replacement\n');
  const edited = run(f.root);
  assert.equal(edited.status, 0, edited.stderr);
  const report = JSON.parse(edited.stdout);
  assert.equal(report.counts.qualified, 0);
  assert.equal(report.cases[0].stale_reason, 'audit_changed');
  rmSync(join(f.root, audit));
  const removed = run(f.root);
  assert.equal(removed.status, 0, removed.stderr);
  assert.equal(JSON.parse(removed.stdout).cases[0].stale_reason, 'audit_missing');
});

test('audit note links and title IDs must agree with the reviewed case', t => {
  const f = fixture(t);
  f.batch('first', [f.writeCase(1, {titleId: 'UC-002'})]);
  const titleConflict = run(f.root);
  assert.equal(titleConflict.status, 1);
  assert.match(titleConflict.stderr, /title and filename IDs must match/);
  assert.equal(titleConflict.stdout, '');
  f.batch('first', [f.writeCase(1)], '# Unrelated replacement\n');
  const unbound = run(f.root);
  assert.equal(unbound.status, 1);
  assert.match(unbound.stderr, /audit note needs a direct Markdown link/);
  assert.equal(unbound.stdout, '');
});

test('review queue preserves ledger counts and follows documented renumbering despite reuse of the old ID', t => {
  const f = fixture(t);
  f.writeCase(1);
  f.writeCase(2);
  f.writeCase(3);
  f.writeCase(4);
  f.writeCase(5);
  const revision = pinSnapshot(f.root, 5, {'cases/003-case.md': 'cases/007-moved.md'});
  renameSync(join(f.root, 'cases/003-case.md'), join(f.root, 'cases/007-moved.md'));
  writeFileSync(join(f.root, 'cases/003-different.md'), '# UC-003：Different case\n');
  writeFileSync(join(f.root, 'cases/007-moved.md'), '# UC-007：Moved case\n');
  writeFileSync(join(f.root, 'cases/004-case.md'), '# UC-004：Updated since snapshot\n');
  rmSync(join(f.root, 'cases/005-case.md'));
  f.batch('recent', [f.writeCase(8), f.writeCase(9, {decision: 'pending'}),
    f.writeCase(10, {decision: 'excluded', missing: true})]);
  writeFileSync(join(f.root, 'sources/qualification-audit-2026-10-16.md'),
    '# Historical audit\n- [old](../cases/003-case.md): B\n- [current](../cases/003-different.md): pending\n');

  const regular = run(f.root);
  const compared = run(f.root, '--review-queue');
  assert.equal(regular.status, 0, regular.stderr);
  assert.equal(compared.status, 0, compared.stderr);
  const {review_queue: queue, ...report} = JSON.parse(compared.stdout);
  assert.deepEqual(report, JSON.parse(regular.stdout));
  assert.equal(queue.revision, revision);
  assert.deepEqual(queue.absent_snapshot_paths, ['cases/005-case.md']);
  assert.deepEqual(queue.counts, {ledger_review: 2, new_path: 1, changed: 2, same_bytes: 2, ledger_decided: 1});
  assert.deepEqual(queue.cases.map(row => [row.id, row.priority, row.snapshot_path]), [
    ['UC-009', 'ledger_review', null], ['UC-010', 'ledger_review', null],
    ['UC-003', 'new_path', null], ['UC-004', 'changed', 'cases/004-case.md'],
    ['UC-007', 'changed', 'cases/003-case.md'], ['UC-001', 'same_bytes', 'cases/001-case.md'],
    ['UC-002', 'same_bytes', 'cases/002-case.md'], ['UC-008', 'ledger_decided', null],
  ]);
  const moved = queue.cases.find(row => row.id === 'UC-007');
  const reused = queue.cases.find(row => row.id === 'UC-003');
  assert.deepEqual(moved.historical_references, [{path: 'cases/003-case.md', lines: [2]}]);
  assert.deepEqual(reused.historical_references, [{path: 'cases/003-different.md', lines: [3]}]);
  assert.deepEqual(queue.cases.find(row => row.id === 'UC-002').historical_references, []);

  writeFileSync(join(f.root, 'cases/003-case.md'), '# UC-003：Ambiguous former path\n');
  rmSync(join(f.root, 'cases/003-different.md'));
  const conflict = run(f.root, '--review-queue');
  assert.equal(conflict.status, 1);
  assert.match(conflict.stderr, /former snapshot path still exists/);
  assert.equal(conflict.stdout, '');
});

test('review queue handles a 2,000-case tree and refuses an unavailable snapshot', t => {
  const f = fixture(t);
  for (let number = 1; number <= 2000; number++) f.writeCase(number);
  pinSnapshot(f.root, 2000);
  f.batch('recent', [f.writeCase(2000)]);
  writeFileSync(join(f.root, 'cases/1999-case.md'), '# UC-1999：Changed\n');
  const result = run(f.root, '--review-queue');
  assert.equal(result.status, 0, result.stderr);
  const queue = JSON.parse(result.stdout).review_queue;
  assert.deepEqual(queue.counts, {ledger_review: 0, new_path: 0, changed: 1, same_bytes: 1998, ledger_decided: 1});
  assert.equal(queue.cases[0].id, 'UC-1999');
  assert.equal(queue.cases.at(-1).id, 'UC-2000');

  const draft = draftRequest(f, [{id: 'UC-1999', decision: 'pending', reason: 'Review the revised case'}],
    '[Revised](../cases/1999-case.md)\n');
  assert.equal(draft.status, 0, draft.stderr);
  assert.equal(JSON.parse(draft.stdout).decisions[0].decision, 'pending');

  writeFileSync(join(f.root, 'docs/qualification/snapshot/baseline.json'),
    JSON.stringify({revision: 'f'.repeat(40), case_files: 2000, renames: {}}));
  const unavailable = run(f.root, '--review-queue');
  assert.equal(unavailable.status, 1);
  assert.match(unavailable.stderr, /Git cat-file failed/);
  assert.equal(unavailable.stdout, '');
  assert.equal(run(f.root).status, 0);
});

function draftRequest(f, decisions, note, auditPath = 'sources/draft.md') {
  if (note !== undefined) writeFileSync(join(f.root, 'sources/draft.md'), note);
  const snapshot = run(f.root, '--review-snapshot', auditPath,
    ...decisions.flatMap(({id}) => ['--case', id]));
  if (snapshot.status !== 0) return snapshot;
  const request = JSON.parse(snapshot.stdout);
  request.decisions = request.decisions.map((row, i) => ({...row, ...decisions[i]}));
  return runDraft(f, request);
}

function runDraft(f, data) {
  const request = join(f.root, 'review.json');
  writeFileSync(request, JSON.stringify(data));
  return run(f.root, '--draft-batch', request);
}

test('draft stamps an explicit mixed batch, leaves the ledger untouched, then round-trips', t => {
  const f = fixture(t);
  f.writeCase(1);
  f.writeCase(2);
  f.writeCase(2000);
  const decisions = [
    {id: 'UC-001', decision: 'pending', reason: 'Awaiting a deployment account'},
    {id: 'UC-002', decision: 'excluded', reason: 'Only a design'},
    {id: 'UC-2000', decision: 'qualified', reason: 'Reviewed deployment',
      primary_source: source, source_type: 'official'},
  ];
  const note = [1, 2, 2000].map(n =>
    '[Reviewed](../cases/' + String(n).padStart(3, '0') + '-case.md)\n').join('');
  const result = draftRequest(f, decisions, note);
  assert.equal(result.status, 0, result.stderr);
  const draft = JSON.parse(result.stdout);
  assert.equal(draft.audit_sha256, hash('sha256', note));
  assert.deepEqual(draft.decisions.map(({id, decision, source_line}) => [id, decision, source_line]), [
    ['UC-001', 'pending', undefined], ['UC-002', 'excluded', undefined], ['UC-2000', 'qualified', 3],
  ]);
  assert.match(run(f.root).stderr, /no decisions found/);
  writeFileSync(join(f.root, 'docs/qualification/new.json'), result.stdout);
  const installed = run(f.root);
  assert.equal(installed.status, 0, installed.stderr);
  assert.deepEqual(JSON.parse(installed.stdout).counts,
    {excluded: 1, missing: 0, pending: 1, qualified: 1, stale: 0, untracked: 0});
});

test('draft rejects ambiguous or missing primary source positions', t => {
  const f = fixture(t);
  f.writeCase(1);
  const row = {id: 'UC-001', decision: 'qualified', reason: 'Reviewed deployment',
    primary_source: source, source_type: 'official'};
  const note = '[Reviewed](../cases/001-case.md)\n';
  writeFileSync(join(f.root, 'cases/001-case.md'),
    '# UC-001：Case\n\n[Original](' + source + ')\n[Same](' + source + ')\n');
  for (const [change, message] of [
    [{}, /occurs on multiple lines/],
    [{source_line: true}, /absent at the specified/],
    [{source_line: 2}, /absent at the specified/],
    [{primary_source: source + '/missing'}, /absent from the draft case/],
  ]) {
    const result = draftRequest(f, [{...row, ...change}], note);
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
    assert.equal(result.stdout, '');
  }
  const resolved = draftRequest(f, [{...row, source_line: 4}], note);
  assert.equal(resolved.status, 0, resolved.stderr);
  assert.equal(JSON.parse(resolved.stdout).decisions[0].source_line, 4);
});

test('draft validates existing decisions, source collisions and audit links before returning JSON', t => {
  const f = fixture(t);
  f.batch('existing', [f.writeCase(1)]);
  const alternateURL = source + '?utm_source=social#different-section';
  f.writeCase(2, {url: alternateURL});
  const first = {id: 'UC-001', decision: 'pending', reason: 'Awaiting proof'};
  const second = {id: 'UC-002', decision: 'qualified', reason: 'Reviewed deployment',
    primary_source: alternateURL, source_type: 'official'};
  const note = '[One](../cases/001-case.md)\n[Two](../cases/002-case.md)\n';
  for (const [rows, review, message] of [
    [[first], note, /duplicate decision for UC-001/],
    [[second], note, /share a qualified primary source/],
    [[second], '[Wrong case](../cases/001-case.md)\n', /audit note needs a direct Markdown link/],
    [[{...second, sha256: 'old'}], note, /case changed since the review snapshot/],
    [[{...second, decision: 'maybe'}], note, /unsupported draft fields/],
    [[{id: 'UC-002', decision: 'pending', reason: ''}], note, /valid decision, SHA-256 and reason/],
  ]) {
    const result = draftRequest(f, rows, review);
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
    assert.equal(result.stdout, '');
  }
  const result = draftRequest(f, [first], undefined, 'sources/../review.json');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /needs a sources\/ audit note/);
  assert.equal(result.stdout, '');
  const stored = run(f.root);
  assert.equal(stored.status, 0, stored.stderr);
  assert.equal(JSON.parse(stored.stdout).counts.qualified, 1);
});

test('draft refuses a saved review request after either reviewed file changes', t => {
  const f = fixture(t);
  f.writeCase(1);
  const note = '[One](../cases/001-case.md)\n';
  const verdict = {id: 'UC-001', decision: 'pending', reason: 'Evidence reviewed'};
  assert.equal(draftRequest(f, [verdict], note).status, 0);
  const request = join(f.root, 'review.json');
  writeFileSync(join(f.root, 'sources/draft.md'), note + 'New conclusion.\n');
  const auditChanged = run(f.root, '--draft-batch', request);
  assert.equal(auditChanged.status, 1);
  assert.match(auditChanged.stderr, /audit changed since the review snapshot/);
  assert.equal(auditChanged.stdout, '');
  writeFileSync(join(f.root, 'sources/draft.md'), note);
  writeFileSync(join(f.root, 'cases/001-case.md'), '# UC-001：Different case\n');
  const caseChanged = run(f.root, '--draft-batch', request);
  assert.equal(caseChanged.status, 1);
  assert.match(caseChanged.stderr, /case changed since the review snapshot/);
  assert.equal(caseChanged.stdout, '');
});

test('review packet combines case text, historical references and version-bound draft input', t => {
  const f = fixture(t);
  f.writeCase(1);
  f.writeCase(2, {url: 'https://example.com/two'});
  f.batch('existing', [f.writeCase(3)]);
  pinSnapshot(f.root, 3);
  writeFileSync(join(f.root, 'sources/qualification-audit-2026-10-16.md'),
    '# History\n- [One](../cases/001-case.md) was pending.\n');
  const draftAudit = 'sources/draft.md';
  writeFileSync(join(f.root, draftAudit), '[One](../cases/001-case.md)\n[Two](../cases/002-case.md)\n');
  const result = run(f.root, '--review-packet', draftAudit, '--case', 'UC-001', '--case', 'UC-002');
  assert.equal(result.status, 0, result.stderr);
  const packet = JSON.parse(result.stdout);
  assert.match(packet.cases[0].markdown, /example.com\/report/);
  assert.equal(packet.cases[0].historical_references[0].line, 2);
  assert.match(packet.cases[0].historical_references[0].text, /pending/);
  assert.deepEqual(packet.cases[1].historical_references, []);
  assert.equal(packet.cases[0].queue.ledger_status, 'untracked');
  assert.match(packet.scope, /not verdicts/);
  const request = packet.review_snapshot;
  request.decisions.forEach(row => Object.assign(row, {decision: 'pending', reason: 'Reviewed'}));
  writeFileSync(join(f.root, 'review.json'), JSON.stringify(request));
  const draft = run(f.root, '--draft-batch', join(f.root, 'review.json'));
  assert.equal(draft.status, 0, draft.stderr);
  assert.deepEqual(JSON.parse(draft.stdout).decisions.map(row => row.decision), ['pending', 'pending']);
  const historical = join(f.root, 'sources/qualification-audit-2026-10-16.md');
  const original = readFileSync(historical, 'utf8');
  writeFileSync(historical, original + 'Changed.\n');
  const historicalChanged = run(f.root, '--draft-batch', join(f.root, 'review.json'));
  assert.notEqual(historicalChanged.status, 0);
  assert.match(historicalChanged.stderr, /historical audit changed since the review packet/);
  writeFileSync(historical, original);
  writeFileSync(join(f.root, 'cases/001-case.md'), '# UC-001 changed\n');
  const changed = run(f.root, '--draft-batch', join(f.root, 'review.json'));
  assert.notEqual(changed.status, 0);
  assert.match(changed.stderr, /case changed since the review snapshot/);
  const missing = run(f.root, '--review-packet', audit, '--case', 'UC-999');
  assert.notEqual(missing.status, 0);
  assert.equal(missing.stdout, '');
});
