/**
 * GUZOR CITY — Global Search Engine
 */
const GCSearch = {
  index: [],

  buildIndex() {
    this.index = [];
    const businesses = window.DEMO_BUSINESSES || [];
    businesses.forEach((b) => {
      this.index.push({
        type: 'business',
        id: b.id,
        title: b.name,
        subtitle: b.categoryLabel + (b.address ? ' · ' + b.address : ''),
        category: b.category,
        url: `pages/business-details.html?id=${b.id}`,
        searchText: GCHelpers.normalizeSearch([b.name, b.categoryLabel, b.address, b.mahalla, ...(b.tags || [])].join(' '))
      });
    });

    const news = window.DEMO_NEWS || [];
    news.forEach((n) => {
      this.index.push({
        type: 'news',
        id: n.id,
        title: n.title,
        subtitle: n.categoryLabel,
        category: 'news',
        url: `pages/news-details.html?id=${n.id}`,
        searchText: GCHelpers.normalizeSearch([n.title, n.excerpt, n.categoryLabel].join(' '))
      });
    });

    const announcements = window.DEMO_ANNOUNCEMENTS || [];
    announcements.forEach((a) => {
      this.index.push({
        type: 'announcement',
        id: a.id,
        title: a.title,
        subtitle: a.categoryLabel + (a.price ? ` · ${a.price.toLocaleString()} so'm` : ''),
        category: a.category,
        url: `pages/announcement-details.html?id=${a.id}`,
        searchText: GCHelpers.normalizeSearch([a.title, a.description, a.categoryLabel, a.mahalla].join(' '))
      });
    });

    const mahallas = window.DEMO_MAHALLAS || [];
    mahallas.forEach((m) => {
      this.index.push({
        type: 'mahalla',
        id: m.id,
        title: m.name,
        subtitle: m.type === 'village' ? 'Qishloq' : 'Mahalla',
        category: 'location',
        url: `pages/mahallas.html?id=${m.id}`,
        searchText: GCHelpers.normalizeSearch([m.name, m.description].join(' '))
      });
    });
  },

  search(query, limit = GC_CONFIG.SEARCH.MAX_RESULTS) {
    if (!query || query.length < GC_CONFIG.SEARCH.MIN_CHARS) return [];
    const q = GCHelpers.normalizeSearch(query);
    const results = this.index
      .map((item) => {
        let score = 0;
        if (item.searchText.includes(q)) score += 10;
        if (item.title && GCHelpers.normalizeSearch(item.title).startsWith(q)) score += 20;
        if (item.title && GCHelpers.normalizeSearch(item.title).includes(q)) score += 5;
        // Word match
        const words = q.split(' ');
        words.forEach((w) => {
          if (w.length > 1 && item.searchText.includes(w)) score += 3;
        });
        return { ...item, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
    return results;
  },

  groupResults(results) {
    const groups = {};
    results.forEach((r) => {
      if (!groups[r.type]) groups[r.type] = [];
      groups[r.type].push(r);
    });
    return groups;
  },

  typeLabel(type) {
    const labels = {
      business: 'Bizneslar',
      news: 'Yangiliklar',
      announcement: 'E\'lonlar',
      mahalla: 'Mahallalar',
      job: 'Ish o\'rinlari',
      event: 'Tadbirlar'
    };
    return labels[type] || type;
  },

  initUI() {
    this.buildIndex();
    const inputs = document.querySelectorAll('.global-search-input');
    inputs.forEach((input) => {
      const wrap = input.closest('.global-search-wrap');
      let dropdown = wrap?.querySelector('.search-dropdown');
      if (!dropdown && wrap) {
        dropdown = document.createElement('div');
        dropdown.className = 'search-dropdown';
        wrap.appendChild(dropdown);
      }

      const doSearch = GCHelpers.debounce((q) => {
        if (!dropdown) return;
        if (q.length < GC_CONFIG.SEARCH.MIN_CHARS) {
          dropdown.classList.remove('active');
          dropdown.innerHTML = '';
          return;
        }
        const results = this.search(q);
        GCStorage.addSearchHistory(q);
        if (results.length === 0) {
          dropdown.innerHTML = `<div class="search-result-item text-secondary">Natija topilmadi</div>`;
          dropdown.classList.add('active');
          return;
        }
        const groups = this.groupResults(results);
        let html = '';
        Object.entries(groups).forEach(([type, items]) => {
          html += `<div class="search-group-title">${this.typeLabel(type)}</div>`;
          items.forEach((item) => {
            const base = GCHelpers.basePath();
            html += `
              <a href="${base}${item.url}" class="search-result-item">
                <div>
                  <div class="font-medium">${GCHelpers.escapeHtml(item.title)}</div>
                  <div class="text-xs text-secondary">${GCHelpers.escapeHtml(item.subtitle || '')}</div>
                </div>
              </a>`;
          });
        });
        dropdown.innerHTML = html;
        dropdown.classList.add('active');
      }, GC_CONFIG.SEARCH.DEBOUNCE_MS);

      input.addEventListener('input', (e) => doSearch(e.target.value));
      input.addEventListener('focus', () => {
        if (input.value.length >= GC_CONFIG.SEARCH.MIN_CHARS) doSearch(input.value);
      });
      document.addEventListener('click', (e) => {
        if (wrap && !wrap.contains(e.target)) dropdown?.classList.remove('active');
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') dropdown?.classList.remove('active');
      });
    });
  }
};