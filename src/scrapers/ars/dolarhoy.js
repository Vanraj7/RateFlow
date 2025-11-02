import axios from "axios";
import * as cheerio from "cheerio";

export async function fetchDolarHoy() {
  try {
    const { data } = await axios.get("https://dolarhoy.com/");
    const $ = cheerio.load(data);

    const buy = parseFloat(
      $(".compra .val")
        .first()
        .text()
        .replace("$", "")
        .replace(",", ".")
        .trim()
    );

    const sell = parseFloat(
      $(".venta .val")
        .first()
        .text()
        .replace("$", "")
        .replace(",", ".")
        .trim()
    );

    if (!buy || !sell) throw new Error("Failed to parse exchange rates.");

    return {
      source: "https://dolarhoy.com/",
      buy_price: buy,
      sell_price: sell,
    };
  } catch (error) {
    console.error("⚠️ Error fetching from dolarhoy.com:", error.message);
    return null;
  }
}
