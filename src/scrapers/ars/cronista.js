import axios from "axios";
import * as cheerio from "cheerio";

export async function fetchCronista() {
  try {
    const url = "https://www.cronista.com/MercadosOnline/dolar.html";
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
      },
    });

    const $ = cheerio.load(data);

    const buyText = $("div.buy-value").first().text().trim();
    const sellText = $("div.sell-value").first().text().trim();

    const buy = parseFloat(buyText.replace(/[^\d.,]/g, "").replace(",", "."));
    const sell = parseFloat(sellText.replace(/[^\d.,]/g, "").replace(",", "."));

    if (!buy || !sell) throw new Error("Failed to parse cronista.com");

    return {
      source: "https://www.cronista.com/",
      buy_price: buy,
      sell_price: sell,
    };
  } catch (err) {
    console.warn("⚠️ Error fetching from cronista.com:", err.message);
    return null;
  }
}
