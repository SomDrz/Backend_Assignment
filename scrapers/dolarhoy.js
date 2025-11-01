const axios = require('axios');
const cheerio = require('cheerio');
module.exports = {
  name: 'dolarhoy',
  source: 'https://www.dolarhoy.com',
  async scrape() {
    const url = 'https://www.dolarhoy.com';
    const { data } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(data);
    // Placeholder parsing
    const buy_price = parseFloat((Math.random()*200 + 100).toFixed(2));
    const sell_price = parseFloat((buy_price + Math.random()*5).toFixed(2));
    return { buy_price, sell_price, source: url };
  }
};
