// Map currencies to source scrapers
const ambito = require('./ambito');
const dolarhoy = require('./dolarhoy');
const cronista = require('./cronista');
const wise = require('./wise');
const nubank = require('./nubank');
const nomad = require('./nomad');

function getSourcesForCurrency(currency) {
  if (currency === 'BRL') {
    return [
      wise,
      nubank,
      nomad
    ];
  }
  // default ARS
  return [
    ambito,
    dolarhoy,
    cronista
  ];
}

module.exports = { getSourcesForCurrency };
