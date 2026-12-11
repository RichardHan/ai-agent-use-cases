#!/usr/bin/env python3
"""Summarize explicit, version-bound qualification decisions for public cases."""
import argparse
import hashlib
import json
import re
import subprocess
from collections import Counter
from pathlib import Path
from runpy import run_path

SOURCE_SCAN = run_path(str(Path(__file__).with_name('candidate-source-scan.py')))
HISTORICAL_LINK = run_path(str(Path(__file__).with_name('audit-reference-scan.py')))['LINK']
HISTORICAL_AUDIT = 'sources/qualification-audit-2026-10-16.md'
DECISIONS = {'qualified', 'excluded', 'pending'}
SOURCE_TYPES = {'official', 'author_report', 'original_research', 'independent_test'}
SHA256 = re.compile(r'[a-f0-9]{64}')
AUDIT_CASE_LINK = re.compile(r'\]\(\.\./(cases/[^)#?\s]+\.md)\)')
SNAPSHOT_PATH = 'docs/qualification/snapshot/baseline.json'
CASE_FILENAME = re.compile(r'^([0-9]+)-')
QUEUE_PRIORITIES = ('ledger_review', 'new_path', 'changed', 'same_bytes', 'ledger_decided')


def case_id_for(path):
    number = CASE_FILENAME.match(Path(path).name)
    if not number:
        raise ValueError(f'{path}: case filename must begin with a numeric ID')
    return f'UC-{int(number[1]):03d}'


def read_public_file(root, path):
    if not path.resolve().is_relative_to(root):
        raise ValueError(f'{path.name}: file resolves outside the repository')
    return path.read_bytes()


def load_decisions(root, draft=None):
    decisions = {}
    audits = {}
    batches = [(batch.relative_to(root).as_posix(), json.loads(read_public_file(root, batch)))
               for batch in sorted((root / 'docs' / 'qualification').glob('*.json'))]
    if draft is not None:
        batches.append(('draft batch', draft))
    for location, data in batches:
        if not isinstance(data, dict) or not isinstance(data.get('decisions'), list):
            raise ValueError(f'{location}: expected a decisions list')
        audit = data.get('audit')
        audit_digest = data.get('audit_sha256')
        if (not isinstance(audit, str) or not re.fullmatch(r'sources/[\w-]+\.md', audit)
                or not isinstance(audit_digest, str) or not SHA256.fullmatch(audit_digest)):
            raise ValueError(f'{location}: expected a sources/ audit note and SHA-256')
        if audit not in audits:
            note = root / audit
            content = read_public_file(root, note) if note.is_file() else None
            audits[audit] = ((hashlib.sha256(content).hexdigest(),
                              set(AUDIT_CASE_LINK.findall(content.decode('utf-8'))))
                             if content is not None else (None, set()))
        for row in data['decisions']:
            if not isinstance(row, dict):
                raise ValueError(f'{location}: each decision must be an object')
            case_id = row.get('id')
            if not isinstance(case_id, str) or not re.fullmatch(r'UC-(?:[0-9]{3}|[1-9][0-9]{3,})', case_id):
                raise ValueError(f'{location}: invalid case ID')
            if case_id in decisions:
                raise ValueError(f'{location}: duplicate decision for {case_id}')
            state = row.get('decision')
            digest = row.get('sha256')
            reason = row.get('reason')
            if (not isinstance(state, str) or state not in DECISIONS
                    or not isinstance(digest, str) or not SHA256.fullmatch(digest)
                    or not isinstance(reason, str) or not reason.strip()):
                raise ValueError(f'{location}: {case_id} needs a valid decision, SHA-256 and reason')
            entry = dict(decision=state, sha256=digest, reason=reason,
                         audit=audit, audit_sha256=audit_digest, batch=location)
            if state == 'qualified':
                source = row.get('primary_source')
                source_type = row.get('source_type')
                source_line = row.get('source_line')
                if (not isinstance(source_type, str) or source_type not in SOURCE_TYPES
                        or type(source_line) is not int or source_line < 1 or not isinstance(source, str)
                        or not SOURCE_SCAN['URL'].fullmatch(source) or not SOURCE_SCAN['canonical'](source)):
                    raise ValueError(f'{location}: {case_id} needs a valid primary source, source type and line')
                entry.update(primary_source=source, source_type=source_type, source_line=source_line)
            decisions[case_id] = entry
    if not decisions:
        raise ValueError('no decisions found in docs/qualification/')
    return decisions, audits


def verify_case(case_id, path, markdown, entry):
    heading = re.search(r'^#[ \t]+(.+)$', markdown, re.MULTILINE)
    heading_id = re.search(r'UC-[0-9]+', heading[1]) if heading else None
    if not heading_id or heading_id[0] != case_id:
        raise ValueError(f'{case_id}: case title and filename IDs must match')
    if entry['decision'] == 'qualified':
        for line, url, key in SOURCE_SCAN['urls_in_text'](markdown, path.name):
            if line == entry['source_line'] and url == entry['primary_source']:
                return key
        raise ValueError(f'{case_id}: primary source is absent from the specified case line')
    return None


def case_paths(root):
    cases = {}
    for path in sorted((root / 'cases').rglob('*.md')):
        case_id = case_id_for(path.name)
        if case_id in cases:
            raise ValueError(f'duplicate case ID {case_id}: {cases[case_id].name}, {path.name}')
        cases[case_id] = path
    if not cases:
        raise ValueError('cases/ has no Markdown files')
    return cases


def scan(root, draft=None):
    root = root.resolve()
    decisions, audits = load_decisions(root, draft)
    cases = case_paths(root)
    counts = Counter(dict.fromkeys(sorted(DECISIONS | {'untracked', 'stale', 'missing'}), 0))
    source_ids = {}
    records = []
    for case_id in sorted(cases.keys() | decisions.keys(), key=lambda value: int(value[3:])):
        path = cases.get(case_id)
        entry = decisions.get(case_id)
        record = dict(entry or {}, id=case_id, path=path.relative_to(root).as_posix() if path else None)
        if path is None:
            status = 'missing'
        elif entry is None:
            status = 'untracked'
        else:
            markdown = read_public_file(root, path)
            audit_digest, audit_links = audits[entry['audit']]
            if hashlib.sha256(markdown).hexdigest() != entry['sha256']:
                status = 'stale'
                record['stale_reason'] = 'case_changed'
            elif audit_digest != entry['audit_sha256']:
                status = 'stale'
                record['stale_reason'] = 'audit_changed' if audit_digest else 'audit_missing'
            else:
                if record['path'] not in audit_links:
                    raise ValueError(f'{case_id}: audit note needs a direct Markdown link to the case')
                status = entry['decision']
                key = verify_case(case_id, path, markdown.decode('utf-8'), entry)
                if key:
                    if key in source_ids:
                        raise ValueError(f'{case_id} and {source_ids[key]} share a qualified primary source')
                    source_ids[key] = case_id
        counts[status] += 1
        records.append(dict(record, status=status))
    return {
        'case_files': len(cases),
        'counts': dict(counts),
        'scope': 'Explicit decisions in the incremental ledger only. Untracked does not mean unreviewed. '
                 'Do not add this subtotal to historical counts; this report does not validate sources online '
                 'or establish a current corpus-wide qualified total.',
        'cases': records,
    }


def audit_hash(root, audit):
    if not isinstance(audit, str) or not re.fullmatch(r'sources/[\w-]+\.md', audit):
        raise ValueError('draft needs a sources/ audit note')
    return hashlib.sha256(read_public_file(root, root / audit)).hexdigest()


def decision_snapshot(root, audit, ids):
    digest = audit_hash(root, audit)
    cases = case_paths(root)
    if len(ids) != len(set(ids)):
        raise ValueError('snapshot case IDs must be unique')
    decisions = []
    for case_id in ids:
        if case_id not in cases:
            raise ValueError(f'{case_id}: snapshot case file does not exist')
        content = read_public_file(root, cases[case_id])
        decisions.append(dict(id=case_id, sha256=hashlib.sha256(content).hexdigest()))
    return dict(audit=audit, audit_sha256=digest, decisions=decisions)


def draft_batch(root, request):
    """Validate explicit reviewer decisions against a captured review snapshot."""
    required = {'audit', 'audit_sha256', 'decisions'}
    if (not isinstance(request, dict) or not required <= request.keys()
            or request.keys() - required - {'historical_audit_sha256'}):
        raise ValueError('draft request needs audit, audit_sha256 and decisions')
    audit = request['audit']
    rows = request['decisions']
    if not isinstance(rows, list) or not rows:
        raise ValueError('draft needs a non-empty decisions list')
    digest = audit_hash(root, audit)
    if digest != request['audit_sha256']:
        raise ValueError('audit changed since the review snapshot')
    if ('historical_audit_sha256' in request
            and audit_hash(root, HISTORICAL_AUDIT) != request['historical_audit_sha256']):
        raise ValueError('historical audit changed since the review packet')
    cases = case_paths(root)
    decisions = []
    for row in rows:
        if not isinstance(row, dict) or not isinstance(row.get('id'), str):
            raise ValueError('draft decision needs a case ID')
        case_id = row['id']
        state = row.get('decision')
        allowed = {'id', 'decision', 'reason', 'sha256'}
        if state == 'qualified':
            allowed.update({'source_type', 'primary_source', 'source_line'})
        if row.keys() - allowed:
            raise ValueError(f'{case_id}: unsupported draft fields')
        if case_id not in cases:
            raise ValueError(f'{case_id}: draft case file does not exist')
        path = cases[case_id]
        content = read_public_file(root, path)
        case_digest = hashlib.sha256(content).hexdigest()
        if case_digest != row.get('sha256'):
            raise ValueError(f'{case_id}: case changed since the review snapshot')
        entry = dict(id=case_id, decision=state, sha256=case_digest, reason=row.get('reason'))
        if state == 'qualified':
            url = row.get('primary_source')
            lines = {line for line, raw, _ in SOURCE_SCAN['urls_in_text'](content.decode('utf-8'), path.name)
                     if raw == url}
            if 'source_line' in row:
                line = row['source_line']
                if type(line) is not int or line not in lines:
                    raise ValueError(f'{case_id}: primary source is absent at the specified draft source_line')
            elif len(lines) == 1:
                line = lines.pop()
            elif not lines:
                raise ValueError(f'{case_id}: primary source is absent from the draft case')
            else:
                raise ValueError(f'{case_id}: primary source occurs on multiple lines, specify source_line')
            entry.update(source_type=row.get('source_type'), primary_source=url, source_line=line)
        decisions.append(entry)
    draft = dict(audit=audit, audit_sha256=digest, decisions=decisions)
    report = scan(root, draft)
    for row in report['cases']:
        if row.get('batch') == 'draft batch' and row['status'] != row['decision']:
            raise ValueError(f"{row['id']}: case or audit changed during drafting")
    if ('historical_audit_sha256' in request
            and audit_hash(root, HISTORICAL_AUDIT) != request['historical_audit_sha256']):
        raise ValueError('historical audit changed during drafting')
    return draft


def git_output(root, *arguments):
    result = subprocess.run(['git', '--no-replace-objects', *arguments], cwd=root, capture_output=True, check=False)
    if result.returncode:
        raise ValueError(f'Git {arguments[0]} failed: {result.stderr.decode(errors="replace").strip()}')
    return result.stdout


def snapshot_blobs(root, revision):
    blobs = {}
    for item in git_output(root, 'ls-tree', '-rz', revision, '--', 'cases/').split(b'\0'):
        if not item:
            continue
        header, path = item.decode('utf-8').split('\t', 1)
        mode, kind, oid = header.split()
        if path.endswith('.md'):
            if kind != 'blob' or mode not in {'100644', '100755'}:
                raise ValueError(f'{path}: snapshot case must be a regular Git blob')
            blobs[path] = oid
    return blobs


def review_queue(root, records):
    config = json.loads(read_public_file(root, root / SNAPSHOT_PATH))
    revision = config['revision']
    renames = config['renames']
    if not isinstance(revision, str) or not re.fullmatch(r'[0-9a-f]{40}|[0-9a-f]{64}', revision):
        raise ValueError('review snapshot requires a full Git commit ID')
    if git_output(root, 'cat-file', '-t', revision).strip() != b'commit':
        raise ValueError('review snapshot revision must identify a commit')
    blobs = snapshot_blobs(root, revision)
    if not blobs or len(blobs) != config['case_files']:
        raise ValueError('review snapshot case file count does not match its configuration')
    digest = 'sha1' if len(revision) == 40 else 'sha256'  # Git object identity, separate from ledger SHA-256.
    if (not isinstance(renames, dict)
            or any(not isinstance(new, str) for new in renames.values())
            or len(set(renames.values())) != len(renames)):
        raise ValueError('review snapshot renames must have unique destination paths')
    for old, new in renames.items():
        if (old not in blobs or new in blobs
                or not re.fullmatch(r'cases/(?:[^/]+/)*[^/]+\.md', new)
                or any(part in {'.', '..'} for part in Path(new).parts)):
            raise ValueError(f'invalid review snapshot rename: {old} -> {new}')
    renamed_from = {new: old for old, new in renames.items()}
    current = {row['path'] for row in records if row['path']}
    # Keep simultaneous old and new files visible as a conflict, never silently pair them.
    if current & renames.keys():
        raise ValueError('a documented former snapshot path still exists in the current case tree')
    references = {}
    for number, line in enumerate(read_public_file(root, root / HISTORICAL_AUDIT).decode('utf-8').splitlines(), 1):
        for name in set(HISTORICAL_LINK.findall(line)):
            references.setdefault('cases/' + name, []).append(number)
    counts = dict.fromkeys(QUEUE_PRIORITIES, 0)
    rows = []
    for row in records:
        path = row['path']
        previous = renamed_from.get(path, path)
        snapshot_path = previous if previous in blobs else None
        if snapshot_path:
            content = read_public_file(root, root / path)
            header = f'blob {len(content)}\0'.encode('ascii')
            snapshot_state = 'same_bytes' if hashlib.new(digest, header + content).hexdigest() == blobs[previous] else 'changed'
        else:
            snapshot_state = 'new_path' if path else None
        if row['status'] in {'pending', 'stale', 'missing'}:
            priority = 'ledger_review'
        elif row['status'] in {'qualified', 'excluded'}:
            priority = 'ledger_decided'
        else:
            priority = snapshot_state
        counts[priority] += 1
        paths = {candidate for candidate in (path, snapshot_path) if candidate}
        links = [{'path': candidate, 'lines': references[candidate]}
                 for candidate in sorted(paths) if candidate in references]
        rows.append(dict(id=row['id'], path=path, ledger_status=row['status'], priority=priority,
                         snapshot_path=snapshot_path, snapshot_state=snapshot_state, historical_references=links))
    missing_paths = sorted(path for path in blobs if renames.get(path, path) not in current)
    return {
        'revision': revision,
        'snapshot_case_files': len(blobs),
        'scope': 'File comparison and historical direct links only. References are not verdicts; missing links '
                 'do not mean unreviewed. Snapshot membership and identical bytes do not establish qualification. '
                 'New paths may include undocumented renames. This queue does not fetch or validate sources.',
        'historical_audit': HISTORICAL_AUDIT,
        'counts': counts,
        'absent_snapshot_paths': missing_paths,
        'cases': sorted(rows, key=lambda row: QUEUE_PRIORITIES.index(row['priority'])),
    }


def review_packet(root, audit, ids):
    """Gather review context without making or inferring a qualification decision."""
    snapshot = decision_snapshot(root, audit, ids)
    historical = read_public_file(root, root / HISTORICAL_AUDIT)
    snapshot['historical_audit_sha256'] = hashlib.sha256(historical).hexdigest()
    report = scan(root)
    queue = review_queue(root, report['cases'])
    rows = {row['id']: row for row in queue['cases']}
    if read_public_file(root, root / HISTORICAL_AUDIT) != historical:
        raise ValueError('historical audit changed while preparing review packet')
    historical_lines = historical.decode('utf-8').splitlines()
    packet = []
    for item in snapshot['decisions']:
        row = rows[item['id']]
        content = read_public_file(root, root / row['path'])
        if hashlib.sha256(content).hexdigest() != item['sha256']:
            raise ValueError(f"{item['id']}: case changed while preparing review packet")
        references = [dict(path=queue['historical_audit'], case_path=ref['path'],
                           line=line, text=historical_lines[line - 1])
                      for ref in row['historical_references'] for line in ref['lines']]
        packet.append(dict(queue=row, markdown=content.decode('utf-8'), historical_references=references))
    if audit_hash(root, audit) != snapshot['audit_sha256']:
        raise ValueError('audit changed while preparing review packet')
    if read_public_file(root, root / HISTORICAL_AUDIT) != historical:
        raise ValueError('historical audit changed while preparing review packet')
    return dict(scope='Offline review context only; historical references are not verdicts. '
                      'Review original sources, results, limitations and duplicates manually.',
                review_snapshot=snapshot, cases=packet)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parent.parent)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--review-queue', action='store_true', help='compare current case files to the pinned historical snapshot')
    mode.add_argument('--draft-batch', type=Path, metavar='REVIEW_JSON',
                      help='validate and print a ledger batch from explicit reviewer decisions')
    mode.add_argument('--review-snapshot', metavar='AUDIT',
                      help='capture the audit note and selected case versions for review')
    mode.add_argument('--review-packet', metavar='AUDIT',
                      help='collect selected case text, historical references and a review snapshot')
    parser.add_argument('--case', action='append', metavar='UC-ID',
                        help='case to include in the review snapshot or packet, repeat for each case')
    args = parser.parse_args()
    if bool(args.review_snapshot or args.review_packet) != bool(args.case):
        parser.error('--review-snapshot or --review-packet and at least one --case must be used together')
    try:
        root = args.root.resolve()
        if args.review_packet:
            report = review_packet(root, args.review_packet, args.case)
        elif args.review_snapshot:
            report = decision_snapshot(root, args.review_snapshot, args.case)
        elif args.draft_batch:
            report = draft_batch(root, json.loads(args.draft_batch.read_text(encoding='utf-8')))
        else:
            report = scan(root)
            if args.review_queue:
                report['review_queue'] = review_queue(root, report['cases'])
    except (KeyError, OSError, TypeError, ValueError) as error:
        parser.exit(1, f'Cannot report qualification progress: {error}\n')
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
