import { getQuotes } from '../models/quotesModel.js';

export default async function slippageController(req, res) {
  try {
    const currency = (req.query.currency || 'ARS').toUpperCase();
    const quotes = await getQuotes(currency);

    const validBuy = quotes.filter(q => q.buy_price != null).map(q => Number(q.buy_price));
    const validSell = quotes.filter(q => q.sell_price != null).map(q => Number(q.sell_price));

    const avg = arr => arr.length ? arr.reduce((a,b) => a+b,0) / arr.length : null;
    const avgBuy = avg(validBuy);
    const avgSell = avg(validSell);

    const result = quotes.map(q => ({
      source: q.source,
      buy_price: q.buy_price,
      sell_price: q.sell_price,
      buy_price_slippage: q.buy_price ? (q.buy_price - avgBuy) / avgBuy : null,
      sell_price_slippage: q.sell_price ? (q.sell_price - avgSell) / avgSell : null
    }));

    res.json({ average_buy_price: avgBuy, average_sell_price: avgSell, results: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
