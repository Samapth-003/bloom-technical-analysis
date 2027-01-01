# Bloom Technical Analysis

Function 04 of Bloom, a set of separate tools for Indian markets. This one works entirely on its own.

Charts and indicators for Indian shares and indices from daily prices, with splits and bonus issues adjusted.

## What it does

- Candlestick, line, weekly and monthly charts
- Simple and exponential averages, Bollinger bands, Supertrend, VWAP over sessions, RSI, MACD, ADX, ATR, stochastic and OBV
- Central pivot range, classic, Fibonacci and Camarilla levels for the next session
- Repeated support and resistance levels, candle patterns and a dated list of crossings
- Split and bonus adjustment, with a warning when a price jump looks like one you have not entered
- Side-by-side reading of every company in the file

## Use it

**On a phone, tablet or computer.** Serve this folder from any web host, GitHub Pages included, and open `index.html`. Your browser can install it to the home screen, and it keeps working offline. Files you load stay on your device.

**On your own computer.** With Node 22.13 or newer and nothing to install:

```sh
npm start        # opens a local server and prints its address
npm test
node cli.js src/sample.json
```

Opening `index.html` by double-clicking does not work, because browsers block script modules on `file://` pages. Use `npm start`.

**From code.**

```js
import { run } from "./src/index.js";
const { summary, records, notes } = run(input);
```

`input` is `{ quotes, instrument, window, slowWindow, period, actions }`. `quotes` are function 01 records. `actions` are `{ type: "split" | "bonus", from, to, exDate }`. A 1:2 bonus (one new share for every two held) is `from: 1, to: 2`. A split from ₹10 to ₹2 face value is `from: 10, to: 2`.

## Data

The page opens with sample data: invented companies, prices and events, always labelled. Load an NSE bhavcopy, an NSE history download or a broker export as CSV. Column names are recognised automatically.


## Files

| Path | Holds |
|---|---|
| `src/index.js` | The calculations. No network, storage or clock |
| `src/page.js` | The page |
| `src/lib.js`, `src/kit.js`, `src/kit.css` | File reading, statistics, forms and charts |
| `shared/` | Unmodified copies of the Bloom contract files |
| `server.js` | Optional server for the Bloom dashboard (`POST /v2/run`) |
| `test/` | Tests, including published worked examples where there are any |

For study and record keeping. Not investment or tax advice. It places no orders.
