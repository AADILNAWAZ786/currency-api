let cache = { timestamp: 0, currency: null, quotes: [] };

export function getCache(currency, ttl) {
  const now = Date.now();
  if (cache.currency === currency && now - cache.timestamp < ttl) {
    return cache.quotes;
  }
  return null;
}

export function setCache(currency, quotes) {
  cache = { timestamp: Date.now(), currency, quotes };
}
