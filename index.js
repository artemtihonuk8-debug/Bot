const http = require('http');
const https = require('https');
const mineflayer = require('mineflayer');

// Міні-сервер, який тримає порт відкритим для Render
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is alive!\n');
}).listen(port, () => {
  console.log(Веб-сервер працює на порту ${port});
});

// Додатковий захист: бот сам пінгує себе кожні 10 хвилин, якщо вказано RENDER_EXTERNAL_URL
setInterval(() => {
  const url = process.env.RENDER_EXTERNAL_URL;
  if (url) {
    https.get(url, (res) => {
      console.log(Самопінг виконано, статус: ${res.statusCode});
    }).on('error', (err) => {
      console.log('Помилка самопінгу:', err.message);
    });
  }
}, 10 * 60 * 1000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'freeworld.mcsh.gg',
    port: 25565,
    username: 'Artem_Play',
    viewDistance: 'tiny'
  });

  bot.on('spawn', () => {
    console.log('Бот успішно зайшов на сервер freeworld.mcsh.gg!');
    setInterval(() => {
      bot.look(Math.random() * Math.PI * 2, 0);
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('Зʼєднання розірвано. Перепідключення через 10 секунд...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    console.log('Помилка підключення:', err.message);
  });
}

createBot();
