"""Embed selected records from the normalized personal bibliography before release."""
import argparse
import json
import re
from pathlib import Path

KEYS = dict(cross='yang2026cross', acbaas='yang2025acbaas', asyncsc='yang2025asyncsc',
            hicocs='yang2025hicocs', splicer='yang2023optimal')
parser = argparse.ArgumentParser()
parser.add_argument('bibliography', type=Path)
parser.add_argument('--check', action='store_true')
args = parser.parse_args()
page = Path(__file__).with_name('index.html')
html = page.read_text(encoding='utf8')
records = re.split(r'\n\s*\n', args.bibliography.read_text(encoding='utf8').strip())
data = {}
for name, key in KEYS.items():
    record, = [r for r in records if r.partition('\n')[0].endswith('{' + key + ',')]
    fields = dict(re.findall(r'^  (\w+) = \{(.+)\},?$', record, re.M))
    if not record.endswith('\n}') or not fields.get('author') or not fields.get('year'):
        raise ValueError(key)
    if name == 'cross' and any(k in fields for k in ('doi', 'pages', 'volume')):
        raise ValueError('Review CROSS publication status and provisional label before syncing')
    data[name] = dict(title=fields['title'], bibtex=record)
if sorted(re.findall(r'data-bib="([^"]+)"', html)) != sorted(data):
    raise ValueError('Citation buttons and keys differ')
payload = json.dumps(data, ensure_ascii=False).replace('<', r'\u003c')
start = html.index('>', html.index('<script id="bib-data"')) + 1
updated = html[:start] + payload + html[html.index('</script>', start):]
if updated != html:
    if args.check:
        raise SystemExit('References out of date')
    page.write_bytes(updated.encode())
print('Matched records:', len(data))
