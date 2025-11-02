// =============================
// IMPORTS
// =============================
import express from "express";
import dotenv from "dotenv";
import { getAverage, getSlippage } from "./utils.js";
import { cacheMiddleware } from "./cache.js";
import db from "./db.js";

// ====== ARS Scrapers ======
import { fetchAmbito } from "./scrapers/ars/ambito.js";
import { fetchDolarHoy } from "./scrapers/ars/dolarhoy.js";
import { fetchCronista } from "./scrapers/ars/cronista.js";

// ====== BRL Scrapers ======
import { fetchNomadGlobal } from "./scrapers/brl/nomadglobal.js";
import { fetchNubank } from "./scrapers/brl/nubank.js";
import { fetchWise } from "./scrapers/brl/wise.js";

// =============================
// INITIAL SETUP
// =============================
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("public"));


// =============================
// HELPER: Fetch and store quotes by currency
// =============================
async function getQuotes(currency = "ars") {
  let sources;

  if (currency === "ars") {
    sources = [fetchAmbito(), fetchDolarHoy(), fetchCronista()];
  } else if (currency === "brl") {
    sources = [fetchNomadGlobal(), fetchNubank(), fetchWise()];
  } else {
    throw new Error("Unsupported currency type");
  }

  const results = await Promise.allSettled(sources);

  const quotes = results
    .filter(r => r.status === "fulfilled" && r.value)
    .map(r => ({
      ...r.value,
      currency,
      updated_at: new Date().toISOString(),
    }));

  // Store fetched quotes in SQLite DB
  const insert = db.prepare(`
    INSERT INTO quotes (currency, source, buy_price, sell_price)
    VALUES (@currency, @source, @buy_price, @sell_price)
  `);
  quotes.forEach(q => insert.run(q));

  return quotes;
}

// =============================
// ROUTES
// =============================

// 🌎 Combined endpoint — ARS + BRL
app.get("/quotes", cacheMiddleware, async (req, res) => {
  try {
    const [arsQuotes, brlQuotes] = await Promise.all([
      getQuotes("ars"),
      getQuotes("brl"),
    ]);

    if (arsQuotes.length === 0 && brlQuotes.length === 0) {
      return res.status(500).json({ error: "No quotes available." });
    }

    res.json({ ars: arsQuotes, brl: brlQuotes });
  } catch (err) {
    console.error("❌ Error fetching quotes:", err);
    res.status(500).json({ error: "Failed to fetch quotes" });
  }
});

// 🇦🇷 ARS endpoints
app.get("/ars/average", cacheMiddleware, async (req, res) => {
  try {
    const quotes = await getQuotes("ars");
    res.json(getAverage(quotes));
  } catch (err) {
    console.error("❌ Error calculating ARS average:", err);
    res.status(500).json({ error: "Failed to calculate ARS average" });
  }
});

app.get("/ars/slippage", cacheMiddleware, async (req, res) => {
  try {
    const quotes = await getQuotes("ars");
    const avg = getAverage(quotes);
    res.json(getSlippage(quotes, avg));
  } catch (err) {
    console.error("❌ Error calculating ARS slippage:", err);
    res.status(500).json({ error: "Failed to calculate ARS slippage" });
  }
});

// 🇧🇷 BRL endpoints
app.get("/brl/quotes", cacheMiddleware, async (req, res) => {
  try {
    const quotes = await getQuotes("brl");
    if (quotes.length === 0) {
      return res.status(500).json({ error: "No BRL quotes available." });
    }
    res.json(quotes);
  } catch (err) {
    console.error("❌ Error fetching BRL quotes:", err);
    res.status(500).json({ error: "Failed to fetch BRL quotes" });
  }
});

app.get("/brl/average", cacheMiddleware, async (req, res) => {
  try {
    const quotes = await getQuotes("brl");
    res.json(getAverage(quotes));
  } catch (err) {
    console.error("❌ Error calculating BRL average:", err);
    res.status(500).json({ error: "Failed to calculate BRL average" });
  }
});

app.get("/brl/slippage", cacheMiddleware, async (req, res) => {
  try {
    const quotes = await getQuotes("brl");
    const avg = getAverage(quotes);
    res.json(getSlippage(quotes, avg));
  } catch (err) {
    console.error("❌ Error calculating BRL slippage:", err);
    res.status(500).json({ error: "Failed to calculate BRL slippage" });
  }
});

// 🧾 View recent database entries
app.get("/db/quotes", (req, res) => {
  try {
    const rows = db
      .prepare("SELECT * FROM quotes ORDER BY timestamp DESC LIMIT 20")
      .all();
    res.json(rows);
  } catch (err) {
    console.error("❌ Error reading DB:", err);
    res.status(500).json({ error: "Failed to fetch stored quotes" });
  }
});

// ✅ Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// =============================
// START SERVER
// =============================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
