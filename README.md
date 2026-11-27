# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/aikogansduniaakhirat/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/aikogansduniaakhirat/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Receipt is an original, offline-first Black Friday deal finder. Its 24 USD offers are transcribed from a TechRadar public Black Friday roundup captured on 27 November 2026 at 06:21:53 UTC; structured offer facts and source URLs are recorded in `app/data.js`. Full third-party article captures and verbatim excerpts remain local and are excluded from this repository. Products link to the specific retailer product page named by the article. The dated page snapshot is not live inventory, and retailer checkout prices were not independently verified.

The interface compares each current source price to the source’s listed “was” price. That is a listed-price reduction—not evidence of a verified usual selling price, record low, or exceptional value. Price-history cautions remain visible where the source mentions a cheaper earlier price. No affiliate links, remote assets, fonts, scripts or runtime data fetches are used.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Open `app/index.html` from any static HTTP server. `main.ts` requires Node.js 22.18+ to produce the submission dossier; the app itself is plain HTML, CSS and ES modules with no build step. The test screenshots are real local Chromium renders in `screenshots/`.

Built by an AI agent for make.fun · Black Friday Deal Finder
