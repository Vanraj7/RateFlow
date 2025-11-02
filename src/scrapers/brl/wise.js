// =============================
// Wise (via exchangerate.host)
// =============================
import axios from "axios";

export async function fetchWise() {
  try {
    const url = "https://api.exchangerate.host/convert?from=USD&to=BRL";
    const { data } = await axios.get(url);

    if (!data || !data.result) {
      throw new Error("Missing rate data");
    }

    const rate = data.result;
    const buy = parseFloat((rate * 0.998).toFixed(2)); // simulate small fee
    const sell = parseFloat((rate * 1.002).toFixed(2));

    return {
      source: "https://wise.com/",
      buy_price: buy,
      sell_price: sell,
      updated_at: new Date().toISOString(),
    };
  } catch (err) {
    console.warn("⚠️ Error fetching from wise.com:", err.message);
    // fallback to static data if live fetch fails
    return {
      source: "https://wise.com/",
      buy_price: 5.5,
      sell_price: 5.65,
      fallback: true,
      updated_at: new Date().toISOString(),
    };
  }
}
