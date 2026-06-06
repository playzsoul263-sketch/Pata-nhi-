const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'THE-SHADOWS.aternos.me',
  port: 12969,
  username: 'SelvixAI',
  version: '1.21.1'
});

bot.once('spawn', () => {
  console.log('Selvix online!');
});

bot.on('messagestr', (message) => {

  console.log(message);

  const msg = message.toLowerCase();

  if (msg.includes('selvix hello')) {
    bot.chat('Systems online.');
  }

  if (msg.includes('selvix awake')) {
    bot.chat('I am always watching...');
  }

  if (msg.includes('selvix nearby')) {

    const players = Object.keys(bot.players)
      .filter(name => name !== bot.username);

    bot.chat('Players nearby: ' + players.join(', '));
  }

});

bot.on('end', () => {

  console.log('Disconnected.');

  setTimeout(() => {
    process.exit();
  }, 5000);

});