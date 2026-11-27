import pathlib,re,json,importlib.util,datetime
from html.parser import HTMLParser
root=pathlib.Path(__file__).resolve().parents[1]
class Text(HTMLParser):
 def __init__(self): super().__init__(); self.skip=0;self.parts=[]
 def handle_starttag(self,t,a):
  if t in ('script','style'):self.skip+=1
  if t=='a':self.parts.append('\nLINK '+dict(a).get('href','')+' ')
  if t in ('p','h2','h3','li','div'):self.parts.append('\n')
 def handle_endtag(self,t):
  if t in ('script','style'):self.skip=max(0,self.skip-1)
 def handle_data(self,d):
  if not self.skip:self.parts.append(d)
p=Text();p.feed((root/'research/techradar.html').read_text());s=''.join(p.parts)
(root/'research/techradar-readable.txt').write_text(s)
lines=s.splitlines()
for i,line in enumerate(lines):
 if re.search(r'was\s*\$|now\s*\$',line,re.I):print(i, '\n'.join(lines[max(0,i-2):i+4])[:1600])
print('MODULE candidates')
for base in ['/home/ubuntu/makefun/work','/tmp','/usr/local/lib/node_modules','/opt']:
 for p in pathlib.Path(base).glob('**/playwright/package.json'):
  print(str(p))
print('CHECK',datetime.datetime.now(datetime.timezone.utc).isoformat())
