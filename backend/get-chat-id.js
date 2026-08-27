/**
 * Yordamchi skript: Telegram chat_id ni topish uchun.
 *
 * Qadamlar:
 *  1. config.json faylida BOT_TOKEN ni to'ldiring (config.example.json dan nusxa oling)
 *  2. Telegram'da o'z botingizni toping va unga /start yozing
 *     (masalan @ilyosxoja_usmonov shu botga birinchi bo'lib yozishi kerak)
 *  3. Shu skriptni ishga tushiring:   node get-chat-id.js
 *  4. Chiqqan chat_id raqamini config.json dagi CHAT_ID maydoniga qo'ying
 */

const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(__dirname, 'config.json');

let config;
try {
  config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
} catch {
  console.log("config.json topilmadi. Avval config.example.json dan nusxa oling:");
  console.log("  cp config.example.json config.json");
  process.exit(1);
}

if (!config.BOT_TOKEN || config.BOT_TOKEN.includes('BOTFATHER_BERGAN')) {
  console.log('Avval config.json fayliga haqiqiy BOT_TOKEN ni yozing.');
  process.exit(1);
}

fetch(`https://api.telegram.org/bot${config.BOT_TOKEN}/getUpdates`)
  .then((r) => r.json())
  .then((data) => {
    if (!data.ok) {
      console.log('Telegram xato qaytardi:', data.description);
      return;
    }
    const chats = (data.result || [])
      .map((u) => u.message?.chat)
      .filter(Boolean);

    if (chats.length === 0) {
      console.log('Hech narsa topilmadi.');
      console.log('Avval Telegram-da botingizni ochib, /start yozganingizga ishonch hosil qiling, so\'ng qayta urinib ko\'ring.');
      return;
    }

    console.log('Topilgan chatlar:\n');
    const seen = new Set();
    chats.forEach((c) => {
      if (seen.has(c.id)) return;
      seen.add(c.id);
      console.log(`  Ism: ${c.first_name || ''} ${c.last_name || ''}`.trim());
      console.log(`  Username: @${c.username || '-'}`);
      console.log(`  chat_id: ${c.id}`);
      console.log('  ----------');
    });
    console.log('\nTo\'g\'ri chat_id ni config.json dagi CHAT_ID maydoniga qo\'ying.');
  })
  .catch((e) => console.log('Xatolik:', e.message));
