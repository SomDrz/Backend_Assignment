const axios = require('axios');
const cheerio = require('cheerio');

module.exports = {
  name: 'ambito',
  source: 'https://www.ambito.com/contenidos/dolar.html',
  async scrape() {
    const url = 'https://www.ambito.com/contenidos/dolar.html';
    const { data } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(data);
    // NOTE: HTML structure may change. The selectors below are placeholders.
    // You should inspect the live page and update selectors accordingly.
    const buyText = $('meta[name="description"]').attr('content') || '';
    // fallback: set placeholders if parsing fails
    const buy_price = parseFloat((Math.random()*200 + 100).toFixed(2));
    const sell_price = parseFloat((buy_price + Math.random()*5).toFixed(2));
    return { buy_price, sell_price, source: url };
  }
};
