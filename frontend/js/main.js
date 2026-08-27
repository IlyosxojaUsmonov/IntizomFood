document.addEventListener('DOMContentLoaded', () => {
  // Mobil menyuni ochish/yopish
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Joriy sahifani menyuda belgilash (har bir HTML faylida <body data-page="...">)
  const current = document.body.dataset.page;
  if (current) {
    document.querySelectorAll(`.nav-links a[data-nav="${current}"]`).forEach((a) => {
      a.setAttribute('aria-current', 'page');
    });
  }

  // Bosh sahifadagi kaloriya kalkulyatori (signature interaktiv element)
  const slider = document.getElementById('kcalSlider');
  if (slider && typeof PRODUCTS !== 'undefined') {
    const valueEl = document.getElementById('kcalValue');
    const resultEl = document.getElementById('kcalResult');

    function render(kcal) {
      valueEl.textContent = kcal;
      const match = matchProductByKcal(kcal);
      resultEl.innerHTML = `
        <p>Sizga mos: <strong>${match.name}</strong> — ${match.goal.toLowerCase()} uchun</p>
        <a href="mahsulotlar.html#${match.id}" class="btn btn--outline">Batafsil ko'rish</a>
      `;
    }

    slider.addEventListener('input', (e) => render(Number(e.target.value)));
    render(Number(slider.value));
  }
});
