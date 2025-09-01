const { placeOrder } = require("./binance");

let intervalId;

function startBot() {
  if (intervalId) return;

  intervalId = setInterval(async () => {
    try {
      await placeOrder("BUY", 0.001);
      console.log("✅ Order BUY dieksekusi");
    } catch (err) {
      console.error("❌ Gagal eksekusi order:", err.message);
    }
  }, 600000); // setiap 10 menit
}

function stopBot() {
  clearInterval(intervalId);
  intervalId = null;
}

module.exports = { startBot, stopBot };
