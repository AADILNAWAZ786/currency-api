import axios from 'axios';
import * as cheerio from 'cheerio';
import { parseNumberLoose } from '../utils/parser.js';

const SOURCES = {
  ARS: [
    'https://www.ambito.com/contenidos/dolar.html',
    'https://www.dolarhoy.com',
    'https://www.cronista.com/MercadosOnline/moneda.html?id=ARSB'
  ],
  BRL: [
    'https://wise.com/es/currency-converter/brl-to-usd-rate',
    'https://nubank.com.br/taxas-conversao/',
    'https://www.nomadglobal.com'
  ]
};

async function scrapeGeneric(url) {
  try {
    const res = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(res.data);
    const nums = [];
    ($('body').text().match(/[\d\.,]{3,}\d/g) || []).forEach(n => {
      const parsed = parseNumberLoose(n);
      if (parsed) nums.push(parsed);
    });
    return {
      buy_price: nums[0] || null,
      sell_price: nums[1] || nums[0] || null,
      source: url
    };
  } catch {
    return { buy_price: null, sell_price: null, source: url };
  }
}

export async function fetchAllQuotes(currency) {
  const sources = SOURCES[currency];
  const now = Date.now();
  const results = await Promise.all(sources.map(s => scrapeGeneric(s)));
  return results.map(r => ({ ...r, last_updated: now }));
}
