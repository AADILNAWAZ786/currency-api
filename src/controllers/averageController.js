import { getQuotes } from '../models/quotesModel.js';

export default async function averageController(req, res) {
  try {
    const currency = (req.query.currency || 'ARS').toUpperCase();
    const quotes = await getQuotes(currency);

    const validBuy = quotes.filter(q => q.buy_price != null).map(q => Number(q.buy_price));
    const validSell = quotes.filter(q => q.sell_price != null).map(q => Number(q.sell_price));

    const avg = arr => arr.length ? arr.reduce((a,b) => a+b,0) / arr.length : null;

    res.json({
      average_buy_price: avg(validBuy),
      average_sell_price: avg(validSell),
      sources_count: quotes.length
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
