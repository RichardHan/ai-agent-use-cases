#!/usr/bin/env python3
"""Join URL and passage hints by input file for offline candidate review.

Files should contain public URLs and copied public passages. Hints are not
qualification, duplicate, independence, availability, or agent-use verdicts.
"""
import argparse
import importlib.util
import json
import sys
from pathlib import Path

sys.dont_write_bytecode = True


def load(name, filename):
    spec = importlib.util.spec_from_file_location(name, Path(__file__).with_name(filename))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


source = load('candidate_source', 'candidate-source-scan.py')
passage = load('candidate_passage', 'candidate-passage-scan.py')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument('candidates', nargs='+', type=Path)
    args = parser.parse_args()
    root = args.root.resolve()
    if not (root / 'cases').is_dir() or not (root / 'evidence').is_dir():
        parser.error('root must contain cases and evidence directories')
    try:
        paths = list(dict.fromkeys(str(p.resolve(strict=True)) for p in args.candidates))
        url_report = source.scan(root, [Path(p) for p in paths])
        passage_report = passage.scan(root, [Path(p) for p in paths])
    except (OSError, UnicodeError, ValueError) as exc:
        parser.exit(1, f'Cannot read input: {exc}\n')
    rows = {p: {'path': p, 'urls': [], 'passage_matches': []} for p in paths}
    for result in url_report['results']:
        result['matches'] = [match for match in result['matches']
                             if str((root / match['path']).resolve()) != result['candidate']]
        rows[result['candidate']]['urls'].append(result)
    for match in passage_report['matches']:
        rows[match['candidate']]['passage_matches'].append(match)
        if match['other'] in rows:
            rows[match['other']]['passage_matches'].append(match)
    print(json.dumps({
        'scope': 'Offline lexical hints only; no URL availability, duplicate, independence, agent-use or qualification verdict. Short, translated and rewritten passages may be missed.',
        'corpus_files_scanned': url_report['corpus_files_scanned'],
        'candidates': list(rows.values()),
        'candidate_url_groups': url_report['candidate_url_groups'],
        'case_id_collisions': url_report['case_id_collisions'],
    }, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
