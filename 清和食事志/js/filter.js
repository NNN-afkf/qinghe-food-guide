/* ==========================================================================
   筛选层
   ========================================================================== */

const Filter = (() => {
  const state = {
    category: 'all',
    tastes: [],
    search: ''
  };

  function setCategory(cat) {
    state.category = cat;
    Render.renderCategories(cat);
    apply();
  }

  function toggleTaste(taste) {
    const i = state.tastes.indexOf(taste);
    if (i >= 0) state.tastes.splice(i, 1);
    else state.tastes.push(taste);
    Render.renderTasteBar(state.tastes);
    apply();
  }

  function setSearch(q) {
    state.search = (q || '').trim().toLowerCase();
    apply();
  }

  function apply() {
    let list = window.STORES.slice();

    if (state.category !== 'all') {
      list = list.filter(s => s.category === state.category);
    }

    if (state.tastes.length > 0) {
      list = list.filter(s =>
        state.tastes.every(t => s.tags.includes(t))
      );
    }

    if (state.search) {
      const q = state.search;
      list = list.filter(s => {
        const inName = s.name.toLowerCase().includes(q);
        const inIntro = s.intro.toLowerCase().includes(q);
        const inDish = s.signature.some(d =>
          d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)
        );
        const inTag = s.tags.some(t => t.toLowerCase().includes(q));
        return inName || inIntro || inDish || inTag;
      });
    }

    Render.renderStores(list);
  }

  return { setCategory, toggleTaste, setSearch, apply, state };
})();
