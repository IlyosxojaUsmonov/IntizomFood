document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('orderForm');
  if (!form) return;

  // Backend manzili: lokalda avtomatik localhost ishlatiladi.
  // Backendni hostingga joylashtirgach, pastdagi manzilni shu bilan almashtiring.
  const API_BASE =
    location.hostname === 'localhost' || location.hostname === '127.0.0.1'
      ? 'http://localhost:3000'
      : 'https://SIZNING-BACKEND-MANZILINGIZ.com';

  const paketSelect = document.getElementById('paket');
  const maqsadSelect = document.getElementById('maqsad');
  const muddatSelect = document.getElementById('muddat');
  const summary = document.getElementById('orderSummaryBody');
  const statusBox = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  // Paket dropdownini data.js dagi PRODUCTS bilan to'ldirish
  if (paketSelect && typeof PRODUCTS !== 'undefined') {
    PRODUCTS.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = `${p.name} (${p.kcalMin}–${p.kcalMax} kkal)`;
      paketSelect.appendChild(opt);
    });

    // mahsulotlar.html?paket=... orqali oldindan tanlab kelingan bo'lsa
    const params = new URLSearchParams(location.search);
    const preselect = params.get('paket');
    if (preselect) {
      const match = PRODUCTS.find((p) => p.id === preselect);
      if (match) paketSelect.value = match.name;
    }
  }

  function updateSummary() {
    if (!summary) return;
    const paket = paketSelect ? paketSelect.value : '';
    const maqsad = maqsadSelect ? maqsadSelect.value : '';
    const muddat = muddatSelect ? muddatSelect.value : '';
    const product = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find((p) => p.name === paket) : null;

    summary.innerHTML = `
      <dt>Tanlangan paket</dt><dd>${paket || 'Hali tanlanmagan'}</dd>
      <dt>Kunlik kaloriya</dt><dd>${product ? product.kcalMin + '–' + product.kcalMax + ' kkal' : '—'}</dd>
      <dt>Taxminiy narx</dt><dd>${product ? formatPrice(product.price) + ' / kun' : '—'}</dd>
      <dt>Muddat</dt><dd>${muddat || '—'}</dd>
      <dt>Maqsad</dt><dd>${maqsad || '—'}</dd>
    `;
  }
  [paketSelect, maqsadSelect, muddatSelect].forEach(
    (el) => el && el.addEventListener('change', updateSummary)
  );
  updateSummary();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusBox.className = 'form-status';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Yuborilmoqda...';

    const payload = {
      ism: document.getElementById('ism').value.trim(),
      telefon: document.getElementById('telefon').value.trim(),
      manzil: document.getElementById('manzil').value.trim(),
      paket: paketSelect.value,
      muddat: muddatSelect ? muddatSelect.value : '',
      maqsad: maqsadSelect ? maqsadSelect.value : '',
      izoh: document.getElementById('izoh').value.trim(),
    };

    try {
      const resp = await fetch(`${API_BASE}/api/bron`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) throw new Error(data.error || 'Xatolik yuz berdi');

      statusBox.textContent = "Buyurtmangiz qabul qilindi! Tez orada siz bilan bog'lanamiz.";
      statusBox.classList.add('form-status--ok', 'is-visible');
      form.reset();
      updateSummary();
    } catch (err) {
      statusBox.textContent =
        "Yuborishda xatolik: backend ishga tushirilganini va API manzili to'g'ri sozlanganini tekshiring. (" +
        err.message +
        ')';
      statusBox.classList.add('form-status--error', 'is-visible');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Bron qilish';
    }
  });
});
