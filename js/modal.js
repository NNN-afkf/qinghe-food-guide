/* ==========================================================================
   详情 Modal
   ========================================================================== */

const Modal = (() => {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  function open(id) {
    const store = window.STORES.find(s => s.id === id);
    if (!store) return;

    document.getElementById('modalHero').setAttribute('data-tone', store.coverTone || 'orange');
    document.getElementById('modalEmoji').textContent = store.coverEmoji;
    document.getElementById('modalCat').textContent = window.CATEGORY_MAP[store.category].name + ' · ' + window.CATEGORY_MAP[store.category].emoji;
    document.getElementById('modalName').textContent = store.name;
    document.getElementById('modalIntro').textContent = store.intro;
    document.getElementById('modalRating').textContent = store.rating + ' ★';
    document.getElementById('modalPrice').textContent = '¥' + store.price;
    document.getElementById('modalReviews').textContent = store.reviews.length;
    document.getElementById('modalDishes').textContent = store.signature.length;

    renderDishes(store.signature);
    renderReviews(store.reviews);
    renderRoute(store.route);

    switchTab('dishes');

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function switchTab(name) {
    document.querySelectorAll('.modal__tab').forEach(t => {
      t.classList.toggle('is-active', t.dataset.tab === name);
    });
    document.querySelectorAll('.modal__panel').forEach(p => {
      p.classList.toggle('is-active', p.dataset.panel === name);
    });
  }

  function renderDishes(dishes) {
    const wrap = document.getElementById('panelDishes');
    wrap.innerHTML = `<div class="dish-list">` + dishes.map(d => `
      <div class="dish-item">
        <div class="dish-item__emoji">${d.emoji}</div>
        <div>
          <div class="dish-item__name">${d.name}</div>
          <div class="dish-item__desc">${d.desc}</div>
        </div>
      </div>
    `).join('') + `</div>`;
  }

  function renderReviews(reviews) {
    const wrap = document.getElementById('panelReviews');
    wrap.innerHTML = `<div class="review-list">` + reviews.map(r => {
      const initial = (r.user || '匿').slice(0, 1);
      return `
        <div class="review">
          <div class="review__head">
            <div class="review__avatar">${initial}</div>
            <div>
              <div class="review__user">${r.user}</div>
              <div class="review__meta">${r.grade} · ${r.date}</div>
            </div>
          </div>
          <div class="review__content">${r.content}</div>
        </div>
      `;
    }).join('') + `</div>`;
  }

  function renderRoute(route) {
    const wrap = document.getElementById('panelRoute');
    if (!route) {
      wrap.innerHTML = `<div class="empty-state"><div class="empty-state__icon">🗺️</div><div class="empty-state__title">暂无路线信息</div></div>`;
      return;
    }
    wrap.innerHTML = `
      <div class="route-box">
        <div class="route-box__mode">
          <div class="route-box__icon">🚶</div>
          <div class="route-box__name">步行路线</div>
          <div class="route-box__time">${route.walk.time}</div>
        </div>
        <div class="route-steps">
          ${route.walk.steps.map((step, i) => `
            <div class="route-step">
              <div class="route-step__num">${i + 1}</div>
              <div class="route-step__text">${step}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="route-box">
        <div class="route-box__mode">
          <div class="route-box__icon">🚲</div>
          <div class="route-box__name">骑行路线</div>
          <div class="route-box__time">${route.bike.time}</div>
        </div>
        <div class="route-steps">
          ${route.bike.steps.map((step, i) => `
            <div class="route-step">
              <div class="route-step__num">${i + 1}</div>
              <div class="route-step__text">${step}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
  });
  document.querySelectorAll('.modal__tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.dataset.tab));
  });

  return { open, close };
})();
