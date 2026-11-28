/**
 * GUZOR CITY — LocalStorage / Demo data helpers
 * Demo mode only. Production must use secure server sessions.
 */
const GCStorage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Storage set failed:', e);
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  // User session (demo only)
  getUser() {
    return this.get(GC_CONFIG.STORAGE.USER, null);
  },

  setUser(user) {
    if (!user) {
      this.remove(GC_CONFIG.STORAGE.USER);
      return;
    }
    // Never store password
    const safe = { ...user };
    delete safe.password;
    this.set(GC_CONFIG.STORAGE.USER, safe);
  },

  clearUser() {
    this.remove(GC_CONFIG.STORAGE.USER);
  },

  // Favorites
  getFavorites() {
    return this.get(GC_CONFIG.STORAGE.FAVORITES, []);
  },

  toggleFavorite(id, type = 'business') {
    const favs = this.getFavorites();
    const key = `${type}:${id}`;
    const idx = favs.indexOf(key);
    if (idx >= 0) {
      favs.splice(idx, 1);
    } else {
      favs.push(key);
    }
    this.set(GC_CONFIG.STORAGE.FAVORITES, favs);
    return idx < 0;
  },

  isFavorite(id, type = 'business') {
    return this.getFavorites().includes(`${type}:${id}`);
  },

  // Search history
  getSearchHistory() {
    return this.get(GC_CONFIG.STORAGE.SEARCH_HISTORY, []);
  },

  addSearchHistory(query) {
    if (!query || query.length < 2) return;
    let hist = this.getSearchHistory().filter(q => q.toLowerCase() !== query.toLowerCase());
    hist.unshift(query);
    hist = hist.slice(0, 10);
    this.set(GC_CONFIG.STORAGE.SEARCH_HISTORY, hist);
  },

  // Language
  getLang() {
    return this.get(GC_CONFIG.STORAGE.LANG, GC_CONFIG.DEFAULT_LANG);
  },

  setLang(lang) {
    if (GC_CONFIG.SUPPORTED_LANGS.includes(lang)) {
      this.set(GC_CONFIG.STORAGE.LANG, lang);
    }
  },

  // Notifications (demo)
  getNotifications() {
    return this.get(GC_CONFIG.STORAGE.NOTIFICATIONS, []);
  },

  addNotification(notif) {
    const list = this.getNotifications();
    list.unshift({
      id: Date.now().toString(36),
      read: false,
      createdAt: new Date().toISOString(),
      ...notif
    });
    this.set(GC_CONFIG.STORAGE.NOTIFICATIONS, list.slice(0, 50));
  },

  markNotificationRead(id) {
    const list = this.getNotifications();
    const n = list.find(x => x.id === id);
    if (n) n.read = true;
    this.set(GC_CONFIG.STORAGE.NOTIFICATIONS, list);
  },

  unreadCount() {
    return this.getNotifications().filter(n => !n.read).length;
  }
};