import pathlib,json,re,importlib.util
root=pathlib.Path(__file__).resolve().parents[1]
items=json.loads((root/'research/candidates.json').read_text())
for i in range(38,85):
 d=items[i]
 print(i,d['name'],d['usual'],'->',d['price'],d['store'],d['url'],'\n',re.sub(r'LINK \S+','',d['excerpt'])[:750])
print('PYTHON PLAYWRIGHT',importlib.util.find_spec('playwright'))
for base in ['/usr/lib/node_modules','/usr/local/lib','/opt','/tmp','/home/ubuntu/.npm-global/lib','/home/ubuntu/makefun']:
 for p in pathlib.Path(base).glob('**/*playwright*/package.json'): print('BROWSER MODULE',p)
