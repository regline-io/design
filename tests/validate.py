from html.parser import HTMLParser
from pathlib import Path
from hashlib import sha256
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET
import sys
site = Path(sys.argv[1])
class Check(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=set(); self.refs=[]
    def handle_starttag(self, tag, attrs):
        d=dict(attrs)
        if 'id' in d:
            assert d['id'] not in self.ids
            self.ids.add(d['id'])
        for k in ('src','href'):
            if k in d: self.refs.append(d[k])
c=Check();c.feed((site/'index.html').read_text())
for item in c.refs:
    u=urlsplit(item)
    if not u.scheme and not u.netloc:
        if u.path: assert (site/u.path).exists(), item
        if u.fragment: assert u.fragment in c.ids, item
for name,digest in {'regline-symbol.svg':'03681825976fc0392f3a84f29c037dae2388404d4fc42f3b24325fcfe57f0741','regline-192.png':'5b6e9a8171da2a2588a0cce397a3a0a485e67345f921e5c4d6c1fba1f25aa562','regline-512.png':'e4da65cf3d2bc0e6e79962b844ecee0697755a656586caca1d34c90d9b1ace74'}.items():
    assert sha256((site/'assets'/name).read_bytes()).hexdigest()==digest
for f in (site/'assets').glob('*.svg'): ET.parse(f)
ET.parse(site/'sitemap.xml')
print('Asset hashes, SVGs, sitemap and local links verified.')
