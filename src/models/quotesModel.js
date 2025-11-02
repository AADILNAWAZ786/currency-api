import pool from '../db.js';

export async function saveQuotes(currency, quotes) {
  const client = await pool.connect();
  try {
    const query = `
      INSERT INTO quotes (source, currency, buy_price, sell_price, last_updated)
      VALUES ($1,$2,$3,$4,$5)
      ON CONFLICT (source, currency)
      DO UPDATE SET
        buy_price = EXCLUDED.buy_price,
        sell_price = EXCLUDED.sell_price,
        last_updated = EXCLUDED.last_updated;
    `;
    for (const q of quotes) {
      await client.query(query, [q.source, currency, q.buy_price, q.sell_price, q.last_updated]);
    }
  } finally {
    client.release();
  }
}

export async function getQuotes(currency) {
  const res = await pool.query('SELECT * FROM quotes WHERE currency=$1', [currency]);
  return res.rows;
}
