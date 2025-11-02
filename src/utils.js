// =============================
// utils.js
// Handles quotes fetching, averaging, and slippage
// =============================

import axios from "axios";

import { getCache, setCache } from "./cache.js";
import * as cheerio from "cheerio";

// =============================
// 1️⃣ Fetch USD quotes
// =============================
export async function getQuotes() {
  // Try returning cached data first
  const cached = getCache();
  if (cached) {
    console.log("🟢 Using cached quotes");
    return cached;
  }

  console.log("🔄 Fetching new quotes...");

  // Example static placeholder data (since web scraping varies by site)
  // Later you can replace these with real scrapers (ambito, dolarhoy, etc.)
  const quotes = [
    {
      buy_price: 140.3,
      sell_price: 144.0,
      source: "https://www.ambito.com/contenidos/dolar.html"
    },
    {
      buy_price: 141.5,
      sell_price: 145.2,
      source: "https://www.dolarhoy.com"
    },
    {
      buy_price: 142.1,
      sell_price: 146.3,
      source: "https://www.cronista.com/MercadosOnline/moneda.html?id=ARSB"
    }
  ];

  // (Optional) Example of how you'd scrape:
  // const { data } = await axios.get("https://www.dolarhoy.com");
  // const $ = cheerio.load(data);
  // const buy = parseFloat($("#some-selector").text());
  // const sell = parseFloat($("#some-selector").text());

  // Store in cache for 60s
  setCache(quotes);

  return quotes;
}

// =============================
// 2️⃣ Calculate average buy/sell
// =============================
export function getAverage(quotes) {
  if (!quotes || quotes.length === 0) return {};

  const totalBuy = quotes.reduce((sum, q) => sum + q.buy_price, 0);
  const totalSell = quotes.reduce((sum, q) => sum + q.sell_price, 0);

  const avgBuy = totalBuy / quotes.length;
  const avgSell = totalSell / quotes.length;

  return {
    average_buy_price: parseFloat(avgBuy.toFixed(2)),
    average_sell_price: parseFloat(avgSell.toFixed(2))
  };
}

// =============================
// 3️⃣ Calculate slippage vs average
// =============================
export function getSlippage(quotes, average) {
  if (!quotes || quotes.length === 0) return [];

  return quotes.map(q => ({
    source: q.source,
    buy_price_slippage: parseFloat(((q.buy_price - average.average_buy_price) / average.average_buy_price).toFixed(4)),
    sell_price_slippage: parseFloat(((q.sell_price - average.average_sell_price) / average.average_sell_price).toFixed(4))
  }));
}
