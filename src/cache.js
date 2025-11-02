// =============================
// Simple 60-second in-memory cache
// =============================

let cacheData = null;
let lastFetchTime = 0;
const CACHE_DURATION = 60 * 1000; // 60 seconds

// Middleware to check cache freshness
export function cacheMiddleware(req, res, next) {
  const now = Date.now();

  // If cache expired, clear it
  if (now - lastFetchTime > CACHE_DURATION) {
    cacheData = null;
  }

  // Continue to next route
  next();
}

// Save new data into cache
export function setCache(data) {
  cacheData = data;
  lastFetchTime = Date.now();
}

// Retrieve cached data if still valid
export function getCache() {
  const now = Date.now();
  if (now - lastFetchTime <= CACHE_DURATION) {
    return cacheData;
  }
  return null;
}
