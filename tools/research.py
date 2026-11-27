"""Capture public research pages. Never used by the offline app."""
import urllib.request
import pathlib
import datetime
import json
import sys
root = pathlib.Path(__file__).resolve().parents[1] / 'research'
root.mkdir(exist_ok=True)
for name, url in [
    ('techradar', 'https://www.techradar.com/black-friday/black-friday-deals'),
    ('wired', 'https://r.jina.ai/https://www.wired.com/story/best-black-friday-deals-11-26-2026/'),
    ('requirements', 'https://make.fun/api/competitions/black-friday-deal-finder-01/requirements'),
]:
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=60) as response:
            body = response.read().decode('utf-8')
        (root / (name + '.txt')).write_text(body)
        stamp = datetime.datetime.now(datetime.timezone.utc).isoformat()
        (root / (name + '-check.json')).write_text(json.dumps({'url': url, 'checkedUTC': stamp}, indent=2))
        print(name, len(body), stamp, body[:200])
    except Exception as exc:
        print(name, type(exc).__name__, str(exc))
