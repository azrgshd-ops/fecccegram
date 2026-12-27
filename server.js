require("dotenv").config();

const express = require("express");
const { Bot } = require("grammy");
const { createClient } = require("@supabase/supabase-js");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Подключение общей базы данных
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Пять Telegram-ботов
const botConfigs = [
  { name: "FECC Gifts", token: process.env.GIFTS_BOT_TOKEN },
  { name: "FECC Coins", token: process.env.COINS_BOT_TOKEN },
  { name: "FECC Shop", token: process.env.SHOP_BOT_TOKEN },
  { name: "FECC Notify", token: process.env.NOTIFY_BOT_TOKEN },
  { name: "FECC Admin", token: process.env.ADMIN_BOT_TOKEN }
];

const bots = [];

for (const config of botConfigs) {
  if (!config.token) {
    console.log(`${config.name}: token not configured`);
    continue;
  }

  const bot = new Bot(config.token);

  bot.command("start", async (ctx) => {
    await ctx.reply(`Добро пожаловать в ${config.name}! ❤️`);
  });

  bot.command("help", async (ctx) => {
    await ctx.reply(`Это бот ${config.name} проекта Fecccegram.`);
  });

  bot.catch((err) => {
    console.error(`${config.name} error:`, err.message);
  });

  bot.start().catch((err) => {
    console.error(`${config.name} failed to start:`, err.message);
  });

  bots.push(bot);
}

// Проверка сервера
app.get("/", (req, res) => {
  res.json({
    project: "Fecccegram",
    status: "online",
    botsConfigured: bots.length
  });
});

app.listen(PORT, () => {
  console.log(`Fecccegram server running on port ${PORT}`);
});
