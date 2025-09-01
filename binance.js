const Binance = require("node-binance-api");
const { binance } = require("./config");

const client = new Binance().options({
  APIKEY: binance.apiKey,
  APISECRET: binance.apiSecret,
  useServerTime: true,
  test: false,
});

module.exports = {
  getBalance: async () => {
    const res = await client.futuresBalance();
    return res.find((asset) => asset.asset === "USDT");
  },

  placeOrder: async (side = "BUY", quantity = 0.001) => {
    return await client.futuresOrder({
      symbol: "BTCUSDT",
      side,
      type: "MARKET",
      quantity,
    });
  },
};
