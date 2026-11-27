import pathlib,os
for p in ['/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/opt/google/chrome/chrome','/home/ubuntu/.cache/ms-playwright','/root/.cache/ms-playwright','/home/ubuntu/.cache/puppeteer','/usr/lib/chromium','/snap/bin/chromium']:
 q=pathlib.Path(p)
 print(p, 'exists' if q.exists() else 'missing')
 if q.is_dir() and 'cache' in str(q):
  for c in q.glob('**/chrome'):
   if c.is_file():print('BINARY',c)
for d in ['/usr/bin','/usr/local/bin','/snap/bin']:
 q=pathlib.Path(d)
 if q.exists():
  for p in q.glob('*chrom*'):print('CHROME CANDIDATE',p)
