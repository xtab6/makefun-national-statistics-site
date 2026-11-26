# makefun-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xtab6/makefun-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xtab6/makefun-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat — Indonesia in numbers. A national statistics site that runs in a browser from static files with no network request, on desktop and on a phone: home dashboard, searchable indicators table, population (age pyramid, province bars), economy (GDP by sector, growth, inflation, trade), all 38 provinces with sortable figures, and a data & sources page with a CSV download. Every figure names its source and year (BPS, World Bank, Bank Indonesia, 2024).

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Build the entry output (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/` — the site: `index.html`, `style.css`, `data.js` (all figures), `charts.js` (SVG charts), `views.js` (pages), `main.js` (router)
- `screenshots/` — renders of the site running in a browser
- `main.ts` — copies `app/` and `screenshots/` to the output dir and writes `dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?ref=1mhjsanj&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
