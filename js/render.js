/* ==========================================================================
   渲染层
   ========================================================================== */

const Render = (() => {
  /* ---------- 分类 Tab ---------- */
  function renderCategories(activeCat = 'all') {
    const wrap = document.getElementById('catTabs');
    const counts = countByCategory();

    const tabs = [
      { key: 'all', name: '全部店铺', emoji: '🍴', desc: '一站式浏览' },
      { key: 'canteen', name: '校内食堂', emoji: '🏫', desc: `${counts.canteen} 家` },
      { key: 'offcampus', name: '校外餐厅', emoji: '🏡', desc: `${counts.offcampus} 家` },
      { key: 'halal', name: '清真美食', emoji: '☪️', desc: `${counts.halal} 家` }
    ];

    wrap.innerHTML = tabs.map(t => `
      <button class="cat-tab ${t.key === activeCat ? 'is-active' : ''}" data-cat="${t.key}">
        <span class="cat-tab__icon">${t.emoji}</span>
        <span class="cat-tab__text">
          <span class="cat-tab__name">${t.name}</span>
          <span class="cat-tab__count">${t.desc}</span>
        </span>
      </button>
    `).join('');

    wrap.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.cat;
        Filter.setCategory(cat);
      });
    });
  }

  /* ---------- 口味 chips ---------- */
  function renderTasteBar(activeTastes = []) {
    const wrap = document.getElementById('tasteBar');
    const label = wrap.querySelector('.taste-bar__label');
    wrap.innerHTML = '';
    wrap.appendChild(label);

    window.ALL_TASTES.forEach(t => {
      const chip = document.createElement('button');
      chip.className = 'taste-chip' + (activeTastes.includes(t) ? ' is-active' : '');
      chip.textContent = t;
      chip.dataset.taste = t;
      chip.addEventListener('click', () => Filter.toggleTaste(t));
      wrap.appendChild(chip);
    });
  }

  /* ---------- TOP5 ---------- */
  function renderTop5() {
    const wrap = document.getElementById('top5Rail');
    const top5 = window.STORES
      .filter(s => s.isTop)
      .sort((a, b) => a.topRank - b.topRank);

    wrap.innerHTML = top5.map(s => `
      <article class="top5-card fade-in" data-rank="${s.topRank}" data-id="${s.id}">
        <div class="top5-card__cover">
          <div class="top5-card__rank">${s.topRank}</div>
          <span>${s.coverEmoji}</span>
        </div>
        <div class="top5-card__body">
          <div class="top5-card__name">${s.name}</div>
          <div class="top5-card__reason">${window.TOP_REASONS[s.topRank] || ''}</div>
          <div class="top5-card__price">人均 <strong>¥${s.price}</strong> · ${window.CATEGORY_MAP[s.category].name}</div>
        </div>
      </article>
    `).join('');

    wrap.querySelectorAll('.top5-card').forEach(card => {
      card.addEventListener('click', () => {
        Modal.open(card.dataset.id);
      });
    });
  }

  /* ---------- 店铺网格 ---------- */
  function renderStores(stores) {
    const wrap = document.getElementById('storeGrid');
    const countEl = document.getElementById('storeCount');

    if (!stores || stores.length === 0) {
      wrap.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">🔍</div>
          <div class="empty-state__title">没有符合条件的店铺</div>
          <div class="empty-state__sub">试着减少口味筛选或换个分类</div>
        </div>
      `;
      countEl.textContent = '当前筛选无结果。';
      return;
    }

    countEl.textContent = `当前显示 ${stores.length} 家店铺。`;

    wrap.innerHTML = stores.map(s => `
      <article class="store-card" data-id="${s.id}">
        <div class="store-card__cover" data-tone="${s.coverTone || 'orange'}">
          <span class="store-card__cover-emoji">${s.coverEmoji}</span>
          <span class="store-card__rating">★ ${s.rating}</span>
          <span class="store-card__cat-badge">${window.CATEGORY_MAP[s.category].name}</span>
        </div>
        <div class="store-card__body">
          <h3 class="store-card__name">${s.name}</h3>
          <p class="store-card__intro">${s.intro}</p>
          <div class="store-card__dishes">
            ${s.signature.slice(0, 3).map(d => `<span class="dish-pill">${d.emoji} ${d.name}</span>`).join('')}
          </div>
          <div class="store-card__meta">
            <div>
              <span class="store-card__price">¥${s.price}</span><span class="store-card__price-unit">/人</span>
            </div>
            <span class="store-card__cta">查看详情 <span class="store-card__cta-arrow">→</span></span>
          </div>
        </div>
      </article>
    `).join('');

    wrap.querySelectorAll('.store-card').forEach(card => {
      card.addEventListener('click', () => {
        Modal.open(card.dataset.id);
      });
    });
  }

  /* ---------- 避雷墙 ---------- */
  function renderWarnings() {
    const wrap = document.getElementById('warningWall');
    wrap.innerHTML = window.WARNINGS.map(w => `
      <article class="warning-card">
        <div class="warning-card__icon">${w.icon}</div>
        <div class="warning-card__body">
          <span class="warning-card__tag">${w.type}</span>
          <h3 class="warning-card__name">${w.title}</h3>
          <p class="warning-card__reason">${w.reason}</p>
          <div class="warning-card__name-list">
            ${w.stores.map(s => `<span>📍 ${s}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ---------- 工具 ---------- */
  function countByCategory() {
    return window.STORES.reduce((acc, s) => {
      acc[s.category] = (acc[s.category] || 0) + 1;
      return acc;
    }, { canteen: 0, offcampus: 0, halal: 0 });
  }

  return { renderCategories, renderTasteBar, renderTop5, renderStores, renderWarnings, countByCategory };
})();
