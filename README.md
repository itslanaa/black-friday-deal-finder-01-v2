# DealTruth Friday

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/itslanaa/black-friday-deal-finder-01-v2/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/itslanaa/black-friday-deal-finder-01-v2/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A static Black Friday and Cyber Monday deal finder: 44 real deals at 7 stores, each with its product, store, sale price, usual price, discount, a link to the store, and the day its price was checked. Search and filters for category, store, discount and verdict work offline in the browser, and a comparison table shows the same product at different stores.

## What makes a deal real here

- **NEW LOW** — the lowest price ever recorded for the product.
- **STRONG** — a deep cut against the real street price.
- **FAIR** — a real cut, ordinary or small in dollars.
- **WEAK** — the headline % is inflated, or there is no price cut. Two listings on the site carry this label on purpose, to show the test is real: a TV whose list price was never paid, and earbuds sold at full price with a gift card instead of a discount.

Every percentage and dollar saving on the site is computed from the two prices at render time, so a card can never show a discount its prices do not support.

## How the prices were checked

Each price was read at the named store or in a dated deals report that names the store, on 27–29 Nov 2026. The check day and the source sit on every deal card. Prices move on Black Friday, so the site tells shoppers to check the price at checkout.

## Run it

Serve `app/` with any static server, for example:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080. No build step, no framework, no network requests: the site runs from its own files.

## Hand-in

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's dossier builder:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
