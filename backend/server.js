/**
 * INTIZOM FOOD — bron tizimi backend
 * Hech qanday tashqi kutubxona (npm paketi) talab qilinmaydi — faqat Node.js ning
 * o'zida mavjud modullar ishlatilgan (http, fs, path). Node 18+ versiyasida
 * ishlaydi (global fetch() kerak).
 *
 * Ishga tushirish:  node server.js
 * Standart port:     3000  (PORT muhit o'zgaruvchisi bilan almashtirish mumkin)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(__dirname, 'config.json');
const ORDERS_PATH = path.join(__dirname, 'orders.json');
const PORT = process.env.PORT || 3000;

// ---------- Yordamchi funksiyalar ----------

function loadConfig() {
  try {
    return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
  } catch {
    return { BOT_TOKEN: '', CHAT_ID: '' };
  }
}

function loadOrders() {
  try {
    return JSON.parse(fs.readFileSync(ORDERS_PATH, 'utf-8'));
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  fs.writeFileSync(ORDERS_PATH, JSON.stringify(orders, null, 2), 'utf-8');
}

async function sendTelegramMessage(text) {
  const { BOT_TOKEN, CHAT_ID } = loadConfig();
  if (!BOT_TOKEN || !CHAT_ID) {
    return { ok: false, reason: 'BOT_TOKEN yoki CHAT_ID config.json faylida sozlanmagan.' };
  }
  try {
    const resp = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    });
    const data = await resp.json();
    if (!data.ok) {
      return { ok: false, reason: data.description || 'Telegram xato qaytardi.' };
    }
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: e.message };
  }
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) req.destroy(); // 1MB dan katta so'rovlarni rad etish
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

// ---------- Server ----------

const server = http.createServer(async (req, res) => {
  setCors(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host}`);

  // Yangi bron qabul qilish
  if (req.method === 'POST' && url.pathname === '/api/bron') {
    let data;
    try {
      const raw = await readBody(req);
      data = JSON.parse(raw || '{}');
    } catch {
      return sendJson(res, 400, { ok: false, error: "Noto'g'ri ma'lumot formati." });
    }

    const ism = (data.ism || '').trim();
    const telefon = (data.telefon || '').trim();
    const manzil = (data.manzil || '').trim();
    const paket = (data.paket || '').trim();
    const muddat = (data.muddat || '-').trim();
    const maqsad = (data.maqsad || '-').trim();
    const izoh = (data.izoh || '-').trim();

    if (!ism || !telefon || !manzil || !paket) {
      return sendJson(res, 400, { ok: false, error: "Ism, telefon, manzil va paket majburiy." });
    }

    const order = {
      id: Date.now().toString(),
      sana: new Date().toISOString(),
      ism,
      telefon,
      manzil,
      paket,
      muddat,
      maqsad,
      izoh,
    };

    const orders = loadOrders();
    orders.push(order);
    saveOrders(orders);

    const text =
      `🆕 Yangi bron — INTIZOM FOOD\n\n` +
      `👤 Ism: ${ism}\n` +
      `📞 Telefon: ${telefon}\n` +
      `📍 Manzil: ${manzil}\n` +
      `📦 Paket: ${paket}\n` +
      `🗓 Muddat: ${muddat}\n` +
      `🎯 Maqsad: ${maqsad}\n` +
      `📝 Izoh: ${izoh}`;

    const tg = await sendTelegramMessage(text);
    if (!tg.ok) {
      console.warn('Telegramga yuborilmadi:', tg.reason);
    }

    return sendJson(res, 200, { ok: true, telegramOk: tg.ok, id: order.id });
  }

  // Bronlar ro'yxati (oddiy, himoyasiz — keyinchalik parol/token qo'shish tavsiya etiladi)
  if (req.method === 'GET' && url.pathname === '/api/orders') {
    return sendJson(res, 200, loadOrders());
  }

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, status: 'ishlayapti' });
  }

  sendJson(res, 404, { ok: false, error: 'Topilmadi' });
});

server.listen(PORT, () => {
  console.log(`INTIZOM FOOD backend ${PORT}-portda ishga tushdi`);
  console.log(`Sinov uchun:  curl http://localhost:${PORT}/api/health`);
});
