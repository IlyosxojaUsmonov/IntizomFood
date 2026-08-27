# INTIZOM FOOD — demo sayt

5 sahifali demo: **Bosh sahifa, Mahsulotlar, Natijalar, Aloqa, Bron qilish** — Telegramga xabar yuboradigan kichik backend bilan.

```
intizomfood/
├── frontend/          statik sayt (HTML/CSS/JS, hech qanday build kerak emas)
│   ├── index.html
│   ├── mahsulotlar.html
│   ├── buyurtma.html
│   ├── aloqa.html
│   ├── natijalar.html
│   ├── css/style.css
│   ├── js/data.js         paket ma'lumotlari (narx, kkal, menyu)
│   ├── js/main.js         navigatsiya + bosh sahifadagi kaloriya kalkulyatori
│   ├── js/order.js        bron formasi va backendga yuborish
│   └── images/logo.png
└── backend/            bron qabul qiluvchi kichik server (sof Node.js, npm paket kerak emas)
    ├── server.js
    ├── get-chat-id.js  Telegram chat_id topish uchun yordamchi skript
    ├── config.example.json
    └── orders.json     tushgan bronlar shu yerga ham yoziladi
```

## 1. Diqqat: demo ma'lumotlar

Narxlar, kunlik menyular va "Natijalar" sahifasidagi fikrlar — **namuna**. Haqiqiy nomlar
(Prosta dieta / Standart dieta / Belok standart / Belok premium) va 800–6000 kkal
diapazoni Instagram profilidan olingan, lekin aniq narx/menyu tarkibi yo'q edi — shuning
uchun to'ldirib qo'ydim. Ishga tushirishdan oldin quyidagi joylarni yangilang:

- `frontend/js/data.js` — narx, kaloriya oralig'i, menyu
- `frontend/mahsulotlar.html` — bir xil ma'lumot HTML ichida ham qattiq yozilgan (Google qidiruv uchun)
- `frontend/natijalar.html` — namuna sharhlarni haqiqiy mijozlar fikri bilan almashtiring

## 2. Frontendni ko'rish

Eng oddiyi — `frontend/index.html` faylini brauzerda ochish. Sahifalar va dizaynni
ko'rish uchun shu yetarli.

Bron formasi to'liq ishlashi (backendga ulanishi) uchun frontendni ham lokal serverdan
ochish tavsiya etiladi:

```bash
cd frontend
python3 -m http.server 8080
# yoki: npx serve .
```

So'ng brauzerda `http://localhost:8080` oching.

## 3. Backendni ishga tushirish

Hech qanday `npm install` kerak emas — faqat Node.js (18+) yetarli.

```bash
cd backend
cp config.example.json config.json
node server.js
```

Server `http://localhost:3000` da ishga tushadi. Tekshirish: `curl http://localhost:3000/api/health`

Bu bosqichda bron formasi ishlaydi va `backend/orders.json` fayliga yoziladi — lekin
Telegramga xabar hali bormaydi (buning uchun 4-qadam kerak).

## 4. Telegramga xabar yuborishni sozlash (@ilyosxoja_usmonov)

1. Telegram'da **@BotFather** ni oching, `/newbot` yozing, bot uchun ism va username
   belgilang. Sizga bir **token** beradi (masalan `123456:ABC-...`).
2. `backend/config.json` faylini oching, `BOT_TOKEN` maydoniga shu tokenni qo'ying.
3. Endi **@ilyosxoja_usmonov** akkaunti (siz) yaratilgan botni Telegram'da topib,
   unga **/start** yozishi kerak. (Bot avval sizga yozib bo'lmaydi — himoya
   uchun foydalanuvchi birinchi bo'lib yozishi shart, Telegram shunday ishlaydi.)
4. Terminalda:
   ```bash
   cd backend
   node get-chat-id.js
   ```
   Bu sizning chat_id raqamingizni chiqarib beradi.
5. Chiqqan raqamni `config.json` dagi `CHAT_ID` maydoniga qo'ying.
6. Backendni qayta ishga tushiring (`node server.js`). Shundan keyin buyurtma
   formasidan yuborilgan har bir bron sizning Telegramingizga xabar bo'lib tushadi.

`config.json` — maxfiy fayl, `.gitignore` ga qo'shilgan, hech qachon ochiq joyga
(GitHub public repo va h.k.) yubormang, chunki bot tokeningiz shu yerda.

## 5. Productionga chiqarish (real domenga joylashtirish)

- **Frontend** — istalgan statik hostingga yuklanadi: Netlify, Vercel yoki oddiy
  hosting (masalan dugobaresort.uz joylashgan joy).
- **Backend** — Node.js qo'llab-quvvatlaydigan joyga: Render, Railway yoki VPS.
  `config.json` orqali BOT_TOKEN/CHAT_ID shu yerda ham sozlanadi.
- Backend joylashtirilgach, uning haqiqiy manzilini `frontend/js/order.js`
  faylining yuqorisidagi `API_BASE` qatoriga yozing (hozir u yerda vaqtinchalik
  belgi turibdi: `SIZNING-BACKEND-MANZILINGIZ.com`).

## 6. Keyingi qadam sifatida o'ylab ko'rish mumkin bo'lgan narsalar

- `orders.json` o'rniga haqiqiy baza (masalan SQLite) — bronlar ko'payib ketsa
- `/api/orders` endpointiga parol/token himoyasi qo'shish (hozir ochiq)
- Haqiqiy taom fotolarini `images/` papkasiga qo'shib, kartalarga ulash
