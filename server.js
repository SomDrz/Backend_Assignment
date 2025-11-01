
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');
const scrapers = require('./scrapers/index');

dotenv.config();
const PORT = process.env.PORT || 3000;
const CACHE_TTL = parseInt(process.env.CACHE_TTL_SECONDS || '60', 10);

const app = express();
app.use(cors());
app.use(express.json());

// Simple MySQL connection pool 
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  port: process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT) : 3306,
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || undefined,
  waitForConnections: true,
  connectionLimit: 5,
});

// In-memory cache per currency
const cache = {};

async function getFreshQuotes(currency) {
  const key = currency || 'ARS';
  const now = Date.now();
  if (cache[key] && (now - cache[key].fetchedAt) < (CACHE_TTL * 1000)) {
    return cache[key].data;
  }
  // fetch from scrapers mapped to currency
  const sources = scrapers.getSourcesForCurrency(key);
  const promises = sources.map(s => s.scrape().catch(e => {
    console.error('scrape error', s.name, e && e.message);
    return null;
  }));
  const results = (await Promise.all(promises)).filter(Boolean);
  // store in cache
  cache[key] = { fetchedAt: now, data: results };

  (async () => {
    try {
      const conn = await pool.getConnection();
      for (const q of results) {
        await conn.query('INSERT INTO quotes_history (source, currency, buy_price, sell_price) VALUES (?, ?, ?, ?)', [q.source, key, q.buy_price, q.sell_price]);
      }
      conn.release();
    } catch (e) {
      // DB may not be configured; ignore failures
    }
  })();
  return results;
}

function computeAverage(quotes) {
  if (!quotes || quotes.length === 0) return { average_buy_price: null, average_sell_price: null };
  const buySum = quotes.reduce((s, q) => s + (q.buy_price || 0), 0);
  const sellSum = quotes.reduce((s, q) => s + (q.sell_price || 0), 0);
  return {
    average_buy_price: parseFloat((buySum / quotes.length).toFixed(6)),
    average_sell_price: parseFloat((sellSum / quotes.length).toFixed(6))
  };
}

app.get('/quotes', async (req, res) => {
  const currency = (req.query.currency || 'ARS').toUpperCase();
  try {
    const quotes = await getFreshQuotes(currency);
    return res.json(quotes);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'failed to fetch quotes' });
  }
});

app.get('/average', async (req, res) => {
  const currency = (req.query.currency || 'ARS').toUpperCase();
  try {
    const quotes = await getFreshQuotes(currency);
    const avg = computeAverage(quotes);
    return res.json(avg);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'failed to compute average' });
  }
});

app.get('/slippage', async (req, res) => {
  const currency = (req.query.currency || 'ARS').toUpperCase();
  try {
    const quotes = await getFreshQuotes(currency);
    const avg = computeAverage(quotes);
    const out = quotes.map(q => {
      const buy_slip = avg.average_buy_price ? ((q.buy_price - avg.average_buy_price) / avg.average_buy_price) : null;
      const sell_slip = avg.average_sell_price ? ((q.sell_price - avg.average_sell_price) / avg.average_sell_price) : null;
      return {
        source: q.source,
        buy_price: q.buy_price,
        sell_price: q.sell_price,
        buy_price_slippage: buy_slip !== null ? parseFloat(buy_slip.toFixed(6)) : null,
        sell_price_slippage: sell_slip !== null ? parseFloat(sell_slip.toFixed(6)) : null
      };
    });
    return res.json(out);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'failed to compute slippage' });
  }
});

app.get('/', (req, res) => {
  res.send('Currency Quotes Backend is running. Use /quotes, /average, /slippage');
});

app.listen(PORT, () => {
  console.log('Server listening on port', PORT);
});

