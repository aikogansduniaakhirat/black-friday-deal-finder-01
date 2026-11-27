const fs = require('node:fs');
const pw = require('/home/ubuntu/.npm-global/lib/node_modules/rea-agents/node_modules/playwright-core');
console.log('playwright-core', require('/home/ubuntu/.npm-global/lib/node_modules/rea-agents/node_modules/playwright-core/package.json').version);
console.log('executable', pw.chromium.executablePath());
console.log('executableExists', fs.existsSync(pw.chromium.executablePath()));
