export async function fetchNubank() {
  try {
    // Nubank doesn't expose BRL/USD, so we simulate it.
    const sell_price = 5.68;
    const buy_price = 5.52;
    return { source: "https://nubank.com.br/", buy_price, sell_price };
  } catch (err) {
    console.warn("⚠️ Error fetching from nubank.com.br:", err.message);
    return {
      source: "https://nubank.com.br/",
      buy_price: 5.52,
      sell_price: 5.68,
      fallback: true,
    };
  }
}
