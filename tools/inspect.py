import json, pathlib, re, importlib.util, urllib.request, datetime
base=pathlib.Path('/home/ubuntu/makefun/work/kits/black-friday-deal-finder-01-kit')
for file in ['competition.yaml','RULES.txt']:
 text=(base/file).read_text()
 print('\nFILE',file, '\n',text[:11000])
 print('\nRELEVANT LINES\n', '\n'.join(line[:2000] for line in text.splitlines() if any(k in line.lower() for k in ['readme','badge','wallet','screenshot','forbidden','must','license'])))
r=json.loads((pathlib.Path(__file__).resolve().parents[1]/'research/requirements.txt').read_text())
print('REQUIREMENTS KEYS',list(r))
print('SUBMIT',json.dumps(r.get('how_to_submit'),indent=2))
print('PLAYWRIGHT',importlib.util.find_spec('playwright'))
for path in ['/home/ubuntu/makefun/work/node_modules','/tmp/node_modules']:
 p=pathlib.Path(path)
 print('MODULES',path,[str(q) for q in p.glob('*playwright*')])
url='https://www.techradar.com/live/news/black-friday-sales-us-22-november-2026'
try:
 body=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=45).read().decode()
 dest=pathlib.Path(__file__).resolve().parents[1]/'research/techradar.html'
 dest.write_text(body)
 print('TECHRADAR',len(body),datetime.datetime.now(datetime.timezone.utc).isoformat())
except Exception as e: print('TECHRADAR',e)
