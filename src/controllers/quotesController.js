import { fetchAllQuotes } from '../services/fetchQuotes.js';
import { saveQuotes, getQuotes } from '../models/quotesModel.js';
import { getCache, setCache } from '../services/cacheService.js';

export default async function quotesController(req, res) {
  try {
    const currency = (req.query.currency || 'ARS').toUpperCase();
    const ttl = process.env.CACHE_TTL_MS || 60000;

    let quotes = getCache(currency, ttl);
    if (!quotes) {
      quotes = await fetchAllQuotes(currency);
      await saveQuotes(currency, quotes);
      setCache(currency, quotes);
    }

    res.json(quotes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
