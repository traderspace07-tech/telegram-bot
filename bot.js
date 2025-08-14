const TelegramBot = require('node-telegram-bot-api');

// Replace with your actual bot token
const token = '8254602405:AAHhdbNdv8Lyr4Pxjsnzx9pcspkudDJMb2k';

const bot = new TelegramBot(token, { polling: true });

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = (msg.text || '').toLowerCase();  // Avoid error if message is not text

  if (['hi', 'hii', 'hello', 'hey'].includes(text)) {
    bot.sendMessage(chatId, '👋 Welcome to Trading Bot!', {
      reply_markup: {
        keyboard: [
          ['📊 Live Market Updates'],
          ['💹 Stock Update'],
          ['🧠 My Strategy']
        ],
        resize_keyboard: true,
        one_time_keyboard: false
      }
    });
  } else if (text === '📊 live market updates') {
    bot.sendMessage(chatId, '🔴 Live market updates coming soon...');
  } else if (text === '💹 stock update') {
    bot.sendMessage(chatId, '📈 Enter stock Name (like TCS, RELIANCE)...');
  } else if (text === '🧠 my strategy') {
    bot.sendMessage(chatId, '🧠 Strategy: 5-10-20 EMA Crossover\nTimeframes: 15-min,30-min,1-hr,1-Day');
  }
});
