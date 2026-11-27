from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1]
for p in sorted((root/'screenshots').iterdir()):
 with Image.open(p) as im:
  print(p.name, im.format, f'{im.width}x{im.height}', 'bytes='+str(p.stat().st_size), 'within_cap='+str(p.stat().st_size<=262144 and max(im.size)<=1280 and min(im.size)>=360))
