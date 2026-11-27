import pathlib,re,json,urllib.parse,datetime
root=pathlib.Path(__file__).resolve().parents[1]
text=(root/'research/techradar-readable.txt').read_text()
pattern=r'LINK (\S+) ([^\n]+)\nLINK \S+ was US\$([\d,.]+)\nLINK \S+\s+now US\$([\d,.]+) at ([^\n]+)'
items=[]
for m in re.finditer(pattern,text):
 url,name,usual,price,store=m.groups()
 query=urllib.parse.parse_qs(urllib.parse.urlparse(url).query)
 direct=next((query[k][0] for k in ['GR_URL','u','url','murl'] if k in query),url)
 if 'amazon.com/' in direct:
  asin=re.search(r'/dp/([A-Z0-9]+)',direct)
  if asin:direct='https://www.amazon.com/dp/'+asin[1]
 item={'name':name.strip(': '),'usual':float(usual.replace(',','')),'price':float(price.replace(',','')),'store':store.strip(),'url':direct,'source':'https://www.techradar.com/live/news/black-friday-sales-us-22-november-2026','excerpt':text[m.start():text.find('Read moreRead less',m.end())].strip(),'checkedUTC':'2026-11-27T06:21:53Z'}
 if item['name'] not in [q['name'] for q in items]:items.append(item)
(root/'research/candidates.json').write_text(json.dumps(items,indent=2))
for i,d in enumerate(items):print(i,d['name'],d['usual'],'->',d['price'],d['store'],d['url'], '\n',re.sub(r'LINK \S+','', d['excerpt'])[:650])
