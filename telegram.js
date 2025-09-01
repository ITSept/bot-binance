const TelegramBot = require("node-telegram-bot-api");
const { telegram } = require("./config");
const { getBalance, placeOrder } = require("./binance");
const { startBot, stopBot } = require("./strategy");

const bot = new TelegramBot(telegram.token, { polling: true });

bot.onText(/\/saldo/, async (msg) => {
  const balance = await getBalance();
  bot.sendMessage(msg.chat.id, `💰 Saldo USDT: ${balance.balance}`);
});

bot.onText(/\/start/, (msg) => {
  startBot();
  bot.sendMessage(msg.chat.id, "🚀 Bot trading dimulai.");
});

bot.onText(/\/stop/, (msg) => {
  stopBot();
  bot.sendMessage(msg.chat.id, "🛑 Bot trading dihentikan.");
});

module.exports = bot;
