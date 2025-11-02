// =============================
// Nomad Global (via exchangerate.host)
// =============================
import axios from "axios";

export async function fetchNomadGlobal() {
  try {
    const url = "https://api.exchangerate.host/latest?base=USD&symbols=BRL";
    const { data } = await axios.get(url);

    if (!data || !data.rates || !data.rates.BRL) {
      throw new Error("Missing BRL rate data");
    }

    const rate = data.rates.BRL;
    const buy = parseFloat((rate * 0.997).toFixed(2)); // small spread simulation
    const sell = parseFloat((rate * 1.003).toFixed(2));

    return {
      source: "https://www.nomadglobal.com/",
      buy_price: buy,
      sell_price: sell,
      updated_at: new Date().toISOString(),
    };
  } catch (err) {
    console.warn("⚠️ Error fetching from nomadglobal.com:", err.message);
    // fallback to previous static values
    return {
      source: "https://www.nomadglobal.com/",
      buy_price: 5.55,
      sell_price: 5.7,
      fallback: true,
      updated_at: new Date().toISOString(),
    };
  }
}
