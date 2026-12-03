const http = require("http");
const https = require("https");
const mineflayer = require("mineflayer");

const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Bot is alive!\n");
}).listen(port, () => {
  console.log("Web server started on port " + port);
});

setInterval(() => {
  const url = process.env.RENDER_EXTERNAL_URL;
  if (url) {
    https.get(url, (res) => {
      console.log("Self-ping status: " + res.statusCode);
    }).on("error", (err) => {
      console.log("Self-ping error: " + err.message);
    });
  }
}, 10 * 60 * 1000);

function createBot() {
  const bot = mineflayer.createBot({
    host: "freeworld.mcsh.gg",
    port: 25565,
    username: "Artem_Play",
    viewDistance: "tiny"
  });

  bot.on("spawn", () => {
    console.log("Bot joined freeworld.mcsh.gg!");
    setInterval(() => {
      bot.look(Math.random() * Math.PI * 2, 0);
      bot.setControlState("jump", true);
      setTimeout(() => bot.setControlState("jump", false), 500);
    }, 30000);
  });

  bot.on("end", () => {
    console.log("Disconnected. Reconnecting in 10 seconds...");
    setTimeout(createBot, 10000);
  });

  bot.on("error", (err) => {
    console.log("Connection error: " + err.message);
  });
}

createBot();
