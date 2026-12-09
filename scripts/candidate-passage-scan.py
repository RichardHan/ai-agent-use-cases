#!/usr/bin/env python3
"""Find similar passages in intake files and the existing Markdown corpus.

Offline lexical hints only: matches are not duplicate or qualification decisions.
Input files should contain the source passages themselves, not just URLs.
"""
import argparse
import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path

URL = re.compile(r'https?://\S+')
SHINGLE = 8
MIN_LENGTH = 60
THRESHOLD = 0.8

def passages(path):
    lines = path.read_text(encoding='utf-8').splitlines()
    paragraph = []
    start = 0
    for number, line in enumerate(lines + [''], 1):
        # Markdown blocks and blank lines start a new passage; wrapped prose stays together.
        boundary = not line.strip() or re.match(r'^\s*(?:#{1,6}\s|[-*+]\s|\d+[.)]\s|\|)', line)
        if boundary and paragraph:
            text = ' '.join(paragraph)
            normalized = ''.join(c for c in unicodedata.normalize('NFKC', URL.sub('', text)).casefold() if c.isalnum())
            if len(normalized) >= MIN_LENGTH:
                yield start, text, frozenset(normalized[i:i + SHINGLE] for i in range(len(normalized) - SHINGLE + 1))
            paragraph = []
        if line.strip() and not re.match(r'^\s*#{1,6}\s', line):
            if not paragraph:
                start = number
            paragraph.append(line.strip())


def scan(root, candidates):
    candidates = list(dict.fromkeys(p.resolve(strict=True) for p in candidates))
    corpus = sorted(p.resolve() for folder in ('cases', 'evidence') for p in (root / folder).rglob('*.md'))
    index = defaultdict(set)
    rows = []
    results = []

    def add(path, line, text, shingles):
        row = len(rows)
        rows.append((path, line, text, shingles))
        for shingle in shingles:
            index[shingle].add(row)

    # Candidate files already in the corpus are processed only as candidates.
    for path in corpus:
        if path not in candidates:
            for line, text, shingles in passages(path):
                add(path, line, text, shingles)
    for path in candidates:
        for line, text, shingles in passages(path):
            possible = set()
            for shingle in shingles:
                possible.update(index.get(shingle, ()))
            for row in sorted(possible):
                other, other_line, other_text, other_shingles = rows[row]
                if other == path:
                    continue
                score = len(shingles & other_shingles) / len(shingles | other_shingles)
                if score >= THRESHOLD:
                    results.append({'candidate': str(path), 'line': line, 'text': text,
                                    'other': str(other), 'other_line': other_line,
                                    'other_text': other_text, 'similarity': round(score, 3)})
            add(path, line, text, shingles)
    return {'corpus_files_scanned': len(corpus), 'candidate_files': len(candidates),
            'scope': 'Lexical hints only; no URL resolution, translation, evidence or duplicate verdict.',
            'matches': results}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parent.parent)
    parser.add_argument('candidates', nargs='+', type=Path)
    args = parser.parse_args()
    root = args.root.resolve(strict=True)
    if not (root / 'cases').is_dir() or not (root / 'evidence').is_dir():
        parser.error('root must contain cases and evidence directories')
    print(json.dumps(scan(root, args.candidates), ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
