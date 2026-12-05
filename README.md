# river-call

River small-bet call math from **pot** and **bet**:

| Output | Formula | Meaning |
|--------|---------|---------|
| required equity | `bet / (pot + 2·bet)` | Equity needed to call; also bluff-catch break-even vs a pure bluff |
| MDF | `pot / (pot + bet)` | Minimum defense frequency |
| alpha | `bet / (pot + bet)` | **Bluffer’s** needed fold frequency (`1 − MDF`) |

**Do not** call alpha the “bluff-catch break-even.” That break-even is the same number as required equity.

Example `?pot=100&bet=33`: required equity ≈ 19.9%, MDF ≈ 75.2%, alpha ≈ 24.8%.

- Source: https://github.com/dev-luling-xyz/river-call
- Registry: [`agents.json`](./agents.json) · [`llms.txt`](./llms.txt)

## Human UI

Open `/river-call/`. Defaults to pot=100, bet=33. Includes a bet-size % pot reference table.

## Agent / JSON

```
GET https://dev.luling.xyz/api/river-call?pot=100&bet=33
```

The page also keeps `?pot=&bet=&format=json` for a browser-rendered JSON document.
Both the page and the API load [`compute.js`](./compute.js) — one implementation.

## Catalog

Listed on Agent home and in `projects.json`.

## Local

```bash
npm run dev   # from the repo root
# http://localhost:8787/river-call/?pot=100&bet=33
# http://localhost:8787/api/river-call?pot=100&bet=33
```
