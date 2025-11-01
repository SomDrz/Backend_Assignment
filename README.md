# Currency Quotes Backend (Node.js + MySQL)

## What you get
- A simple Node.js HTTP server exposing 3 endpoints:
  - `GET /quotes?currency=ARS|BRL` — returns an array of quotes from 3 sources for the requested currency (default ARS).
  - `GET /average?currency=ARS|BRL` — returns average buy/sell among available quotes.
  - `GET /slippage?currency=ARS|BRL` — returns slippage of each source vs the average.
- Uses web scraping (axios + cheerio). Each source scraper tries to parse the page; selectors may need tuning.
- Caches results for up to 60 seconds to guarantee fresh but not excessive requests.
- MySQL usage: basic connection scaffold; endpoints do not require DB but an example table and SQL are included.

## Files
- `app.js` — main server and endpoints
- `scrapers/*.js` — per-source scrapers
- `db/init.sql` — simple MySQL schema
- `.env.example` — example env variables

## How to run
1. Install Node.js >= 18.
2. `npm install`
3. Copy `.env.example` to `.env` and fill the DB credentials.
4. Start server: `npm start`
5. Endpoints:
   - `GET http://localhost:3000/quotes?currency=ARS`
   - `GET http://localhost:3000/average?currency=BRL`
   - `GET http://localhost:3000/slippage?currency=ARS`

## Notes & Caveats
- Selectors in scrapers are best-effort and may need adjustments depending on the live HTML of the sources.
- The assignment asked for deployment and GitHub: this package is ready to push; for deployment use Heroku, Railway, Vercel (server) or any VPS.
- A zip of the project is included in this download.

