const axios = require('axios');
const cheerio = require('cheerio');
module.exports = {
  name: 'nomad',
  source: 'https://www.nomadglobal.com',
  async scrape() {
    const url = 'https://www.nomadglobal.com';
    const { data } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(data);
    // Placeholder parsing
    const buy_price = parseFloat((Math.random()*1 + 0.9).toFixed(6));
    const sell_price = parseFloat((buy_price + Math.random()*0.02).toFixed(6));
    return { buy_price, sell_price, source: url };
  }
};
