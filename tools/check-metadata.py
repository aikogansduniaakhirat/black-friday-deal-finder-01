import json,pathlib,datetime,os
root=pathlib.Path(__file__).resolve().parents[1]
for name in ['techradar.html','techradar-readable.txt','candidates.json','requirements.txt']:
 p=root/'research'/name
 if p.exists():
  st=p.stat();print(name,'bytes',st.st_size,'mtimeUTC',datetime.datetime.fromtimestamp(st.st_mtime,datetime.timezone.utc).isoformat())
print('UTC now',datetime.datetime.now(datetime.timezone.utc).isoformat())
d=json.loads((root/'research/candidates.json').read_text())
print('candidate count',len(d),'unique stores',sorted(set(x['store'] for x in d)))
print('candidate timestamp set',sorted(set(x['checkedUTC'] for x in d)))
print('req mtime',datetime.datetime.fromtimestamp((root/'research/requirements.txt').stat().st_mtime,datetime.timezone.utc).isoformat())
