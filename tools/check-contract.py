import json,pathlib,datetime,importlib.util
p=pathlib.Path(__file__).resolve().parents[1]/'research/requirements.txt'
d=json.loads(p.read_text())
print('README TEMPLATE:',json.dumps(d.get('how_to_submit',{}).get('readme_template'),ensure_ascii=False))
print('BADGES:',json.dumps(d.get('badges'),ensure_ascii=False))
print('OPEN/CLOSE:',json.dumps(d.get('competition'),ensure_ascii=False))
print('UTC NOW:',datetime.datetime.now(datetime.timezone.utc).isoformat())
print('TECHRADAR CHECK:',(p.parent/'techradar-check.json').read_text() if (p.parent/'techradar-check.json').exists() else 'missing')
