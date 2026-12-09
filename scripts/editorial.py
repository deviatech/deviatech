"""Release due Markdown files atomically via one Git commit; inspect the public site."""
import base64
import gzip
import hashlib
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import sys
import time
from datetime import datetime, timezone
from urllib.error import HTTPError
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

QUEUE = Path('editorial/releases.json')
RECEIPTS = Path('editorial/published.json')
BLOG = Path('src/content/blog')
ORIGIN = 'https://deviatech.com'

def digest(data):
    return hashlib.sha256(data).hexdigest()

def due(item, now):
    return datetime.fromisoformat(item['release'].replace('Z', '+00:00')) <= now

def publish(items, now):
    receipts = json.loads(RECEIPTS.read_text())
    waiting = [i for i in items if due(i, now) and i['slug'] not in receipts]
    if not waiting:
        return
    drafts = json.loads(gzip.decompress(base64.b64decode(os.environ['EDITORIAL_DRAFTS'], validate=True)))
    changes = []
    for item in waiting:
        slug = item['slug']
        if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug):
            raise ValueError('Invalid slug')
        path = BLOG / (slug + '.md')
        previous = digest(path.read_bytes()) if path.exists() else None
        content = drafts[slug].encode()
        if previous != item['before'] or digest(content) != item['after']:
            raise ValueError('Draft or existing page changed; reconcile before releasing ' + slug)
        changes.append((path, content))
        receipts[slug] = item['release']
    for path, content in changes:
        path.write_bytes(content)
    RECEIPTS.write_text(json.dumps(receipts, indent=2) + '\n')

class Page(HTMLParser):
    def __init__(self, content):
        super().__init__(convert_charrefs=True)
        self.links = set()
        self.descriptions = []
        self.texts = []
        self.feed(content)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'a':
            self.links.add(attrs.get('href'))
        if tag == 'meta' and attrs.get('name') == 'description':
            self.descriptions.append(attrs.get('content', ''))
    def handle_data(self, text):
        self.texts.append(text.strip())

def fetch(path):
    try:
        with urlopen(Request(ORIGIN + path, headers={'User-Agent':'DeviaTech publication check'}), timeout=20) as result:
            return result.status, result.read().decode()
    except HTTPError as error:
        return error.code, ''

def verify(items, now):
    code, listing = fetch('/blog')
    sitemap_code, xml = fetch('/sitemap.xml')
    if (code, sitemap_code) != (200, 200):
        raise ValueError('Blog index or sitemap unavailable')
    index = Page(listing)
    entries = {node.text for node in ET.fromstring(xml).findall('.//{*}loc')}
    for item in items:
        slug = item['slug']
        url = '/blog/' + slug
        expected = due(item, now)
        visible = expected or item['before'] is not None
        status, content = fetch(url)
        if (status != (200 if visible else 404) or (url in index.links) != visible
                or ((ORIGIN + url) in entries) != visible):
            raise ValueError('Direct URL, listing or sitemap mismatch for ' + slug)
        if visible:
            description = Page(content).descriptions
            if len(description) != 1:
                raise ValueError('Missing description for ' + slug)
            if expected:
                # A later human revision on main remains the source of truth.
                raw = (BLOG / (slug + '.md')).read_text()
                match = re.search(r'^excerpt: (.+)$', raw, re.M)
                if match is None:
                    raise ValueError('Missing excerpt for ' + slug)
                excerpt = match.group(1).strip().strip('"')
                if description != [excerpt] or excerpt not in index.texts:
                    raise ValueError('Published article or listing still has another revision: ' + slug)
            elif (digest(description[0].encode()) == item['excerptHash']
                  or any(digest(t.encode()) == item['excerptHash'] for t in index.texts)):
                raise ValueError('Premature revision for ' + slug)

if __name__ == '__main__':
    items = json.loads(QUEUE.read_text())
    now = datetime.now(timezone.utc)
    if sys.argv[1] == 'publish':
        publish(items, now)
    elif sys.argv[1] == 'verify':
        attempts = int(sys.argv[2]) if len(sys.argv) > 2 else 1
        for attempt in range(attempts):
            try:
                verify(items, now)
                print('All scheduled URLs, blog links, revision excerpts and sitemap entries verified.')
                break
            except (ValueError, OSError, ET.ParseError) as error:
                if attempt + 1 == attempts:
                    raise
                print(error, flush=True)
                time.sleep(20)
    else:
        raise SystemExit('Specify publish or verify')
