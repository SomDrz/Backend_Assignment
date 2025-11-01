const axios = require('axios');
const cheerio = require('cheerio');
module.exports = {
  name: 'wise',
  source: 'https://wise.com/es/currency-converter/brl-to-usd-rate',
  async scrape() {
    const url = 'https://wise.com/es/currency-converter/brl-to-usd-rate';
    const { data } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(data);
    // Placeholder parsing
    const buy_price = parseFloat((Math.random()*1 + 0.9).toFixed(6));
    const sell_price = parseFloat((buy_price + Math.random()*0.01).toFixed(6));
    return { buy_price, sell_price, source: url };
  }
};
