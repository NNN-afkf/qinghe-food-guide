/* ==========================================================================
   入口 · 留言 · 初始化
   ========================================================================== */

(() => {
  /* ---------- 初始渲染 ---------- */
  Render.renderCategories();
  Render.renderTasteBar();
  Render.renderTop5();
  Render.renderWarnings();
  Filter.apply();

  /* ---------- 搜索 ---------- */
  const searchInput = document.getElementById('searchInput');
  let searchTimer = null;
  searchInput.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => Filter.setSearch(e.target.value), 180);
  });

  /* ---------- 导航高亮 ---------- */
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = ['categories', 'top5', 'stores', 'warnings', 'guestbook']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => {
          l.classList.toggle('is-active', l.dataset.nav === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => navObserver.observe(s));

  /* ---------- 留言 localStorage ---------- */
  const STORAGE_KEY = 'qinghe-food-msgs-v1';
  const msgList = document.getElementById('msgList');
  const msgForm = document.getElementById('msgForm');

  function loadMsgs() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveMsgs(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function renderMsgs() {
    const list = loadMsgs();
    if (list.length === 0) {
      msgList.innerHTML = `
        <div class="msg msg__empty">
          还没有评价，做第一个分享真实用餐体验的同学吧 →
        </div>
      `;
      return;
    }
    msgList.innerHTML = list.map(m => {
      const initial = (m.user || '匿').slice(0, 1);
      return `
        <article class="msg">
          <div class="msg__head">
            <div class="msg__avatar">${initial}</div>
            <div>
              <div class="msg__user">${escapeHtml(m.user)}</div>
              <div class="msg__date">${m.date} · ${escapeHtml(m.store)}</div>
            </div>
            <span class="msg__cat">${escapeHtml(m.cat)}</span>
          </div>
          <div class="msg__content">${escapeHtml(m.content)}</div>
        </article>
      `;
    }).join('');
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  msgForm.addEventListener('submit', e => {
    e.preventDefault();
    const user = document.getElementById('msgUser').value.trim();
    const store = document.getElementById('msgStore').value.trim();
    const cat = document.getElementById('msgCat').value;
    const content = document.getElementById('msgContent').value.trim();

    if (!user || !store || !content) return;

    const list = loadMsgs();
    list.unshift({
      user, store, cat, content,
      date: new Date().toISOString().slice(0, 10)
    });
    saveMsgs(list);
    msgForm.reset();
    renderMsgs();

    const btn = msgForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = '✓ 已发布';
    btn.style.background = 'var(--c-jade)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
    }, 1800);
  });

  renderMsgs();

  /* ---------- Hero 数字动态 ---------- */
  const statStores = document.getElementById('statStores');
  const total = window.STORES.length;
  statStores.textContent = total + '+';

  /* ---------- 卡片渐入 ---------- */
  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = (i * 0.05) + 's';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
})();
