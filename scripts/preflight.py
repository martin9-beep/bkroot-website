#!/usr/bin/env python3
"""Lightweight offline preflight checks for the BKroot static website."""
from pathlib import Path
from html.parser import HTMLParser
import sys

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = sorted(ROOT.glob('*.html'))
errors = []

class RefParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ('href', 'src'):
            value = attrs.get(key, '')
            if value and not value.startswith(('http://', 'https://', 'mailto:', 'tel:', '#', 'data:', 'javascript:')):
                self.refs.append(value.split('#', 1)[0].split('?', 1)[0])

for page in HTML_FILES:
    parser = RefParser()
    parser.feed(page.read_text(encoding='utf-8'))
    for ref in parser.refs:
        if not ref:
            continue
        target = (page.parent / ref).resolve()
        if not target.exists():
            errors.append(f'{page.name}: missing local asset/link: {ref}')

required = ['index.html', 'course.html', 'career.html', 'student-guidance.html', '404.html', 'robots.txt', 'DEPLOYMENT.md']
for name in required:
    if not (ROOT / name).is_file():
        errors.append(f'Missing required file: {name}')

sitemap_template = ROOT / 'sitemap.xml.template'
if sitemap_template.exists() and 'YOUR-VERIFIED-DOMAIN.example' not in sitemap_template.read_text(encoding='utf-8'):
    print('NOTE: sitemap template no longer contains the documented placeholder; verify its domain manually.')

if errors:
    print('PREFLIGHT FAILED')
    print('\n'.join(f'- {e}' for e in errors))
    sys.exit(1)

print(f'PREFLIGHT PASSED: {len(HTML_FILES)} HTML pages scanned; local href/src references resolved.')
print('Manual checks still required: real domain, contact details, fees, schedule, browser behavior and hosting configuration.')
