import axios from "axios";

export async function fetchAmbito() {
  const target = "https://mercados.ambito.com/dolar/informal/variacion";
  const proxies = [
    // ✅ Primary: allorigins (most reliable)
    `https://api.allorigins.win/get?url=${encodeURIComponent(target)}`,
    // ✅ Backup: thingproxy
    `https://thingproxy.freeboard.io/fetch/${target}`,
    // ✅ Backup 2: corsproxy.io
    `https://corsproxy.io/?${encodeURIComponent(target)}`,
  ];

  for (const proxyUrl of proxies) {
    try {
      const response = await axios.get(proxyUrl, { timeout: 15000 });

      let data;
      if (response.data.contents) {
        // allorigins style
        data = JSON.parse(response.data.contents);
      } else {
        // others return JSON directly
        data = response.data;
      }

      const buy = parseFloat(data.compra.replace(",", "."));
      const sell = parseFloat(data.venta.replace(",", "."));

      if (!buy || !sell) throw new Error("Invalid values");

      return {
        source: "https://www.ambito.com/",
        buy_price: buy,
        sell_price: sell,
      };
    } catch (err) {
      console.warn(`⚠️ Ambito proxy failed (${proxyUrl}):`, err.message);
    }
  }

  console.error("❌ All proxies failed for Ambito.com");
  return null;
}
