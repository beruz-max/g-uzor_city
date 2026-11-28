/**
 * GUZOR CITY Admin — Persistent demo store (LocalStorage)
 * Production: replace with REST API
 */
const GCAdminStore = {
  KEYS: {
    BUSINESSES: 'gc_admin_businesses',
    NEWS: 'gc_admin_news',
    ANNOUNCEMENTS: 'gc_admin_announcements',
    USERS: 'gc_admin_users',
    ACTIVITY: 'gc_admin_activity',
    SETTINGS: 'gc_admin_settings'
  },

  init() {
    if (!localStorage.getItem(this.KEYS.BUSINESSES)) {
      const seed = (window.DEMO_BUSINESSES || []).map((b) => ({ ...b }));
      this.setBusinesses(seed);
    }
    if (!localStorage.getItem(this.KEYS.NEWS)) {
      this.setNews([...(window.DEMO_NEWS || [])]);
    }
    if (!localStorage.getItem(this.KEYS.ANNOUNCEMENTS)) {
      this.setAnnouncements([...(window.DEMO_ANNOUNCEMENTS || [])]);
    }
    if (!localStorage.getItem(this.KEYS.USERS)) {
      this.setUsers([
        { id: 'u1', name: 'Demo User', email: 'user@guzor.demo', role: 'user', status: 'active', createdAt: '2026-11-01T00:00:00Z' },
        { id: 'u2', name: 'Demo Business', email: 'business@guzor.demo', role: 'business_owner', status: 'active', createdAt: '2026-11-05T00:00:00Z' },
        { id: 'u3', name: 'Norsafarov', email: 'norsafarov@guzor.local', role: 'admin', status: 'active', createdAt: '2026-10-01T00:00:00Z' }
      ]);
    }
    if (!localStorage.getItem(this.KEYS.ACTIVITY)) {
      this.setActivity([
        { id: 'act1', type: 'system', message: 'Admin panel ishga tushdi', time: new Date().toISOString() },
        { id: 'act2', type: 'info', message: 'Demo ma\'lumotlar yuklandi', time: new Date().toISOString() }
      ]);
    }
  },

  getBusinesses() {
    try { return JSON.parse(localStorage.getItem(this.KEYS.BUSINESSES) || '[]'); } catch { return []; }
  },
  setBusinesses(list) {
    localStorage.setItem(this.KEYS.BUSINESSES, JSON.stringify(list));
    // Sync for public pages
    window.DEMO_BUSINESSES = list;
  },

  getNews() {
    try { return JSON.parse(localStorage.getItem(this.KEYS.NEWS) || '[]'); } catch { return []; }
  },
  setNews(list) {
    localStorage.setItem(this.KEYS.NEWS, JSON.stringify(list));
    window.DEMO_NEWS = list;
  },

  getAnnouncements() {
    try { return JSON.parse(localStorage.getItem(this.KEYS.ANNOUNCEMENTS) || '[]'); } catch { return []; }
  },
  setAnnouncements(list) {
    localStorage.setItem(this.KEYS.ANNOUNCEMENTS, JSON.stringify(list));
    window.DEMO_ANNOUNCEMENTS = list;
  },

  getUsers() {
    try { return JSON.parse(localStorage.getItem(this.KEYS.USERS) || '[]'); } catch { return []; }
  },
  setUsers(list) {
    localStorage.setItem(this.KEYS.USERS, JSON.stringify(list));
  },

  getActivity() {
    try { return JSON.parse(localStorage.getItem(this.KEYS.ACTIVITY) || '[]'); } catch { return []; }
  },
  setActivity(list) {
    localStorage.setItem(this.KEYS.ACTIVITY, JSON.stringify(list.slice(0, 100)));
  },
  logActivity(message, type = 'info') {
    const list = this.getActivity();
    list.unshift({ id: 'act' + Date.now(), type, message, time: new Date().toISOString() });
    this.setActivity(list);
  },

  // Business CRUD
  addBusiness(data) {
    const list = this.getBusinesses();
    const item = {
      id: 'b' + Date.now(),
      slug: (data.name || 'biznes').toLowerCase().replace(/\s+/g, '-').slice(0, 40),
      rating: 0,
      reviewCount: 0,
      priceLevel: 1,
      is24_7: false,
      temporarilyClosed: false,
      hoursUnknown: false,
      hours: {
        0: { closed: true },
        1: { open: '09:00', close: '18:00' },
        2: { open: '09:00', close: '18:00' },
        3: { open: '09:00', close: '18:00' },
        4: { open: '09:00', close: '18:00' },
        5: { open: '09:00', close: '18:00' },
        6: { open: '09:00', close: '14:00' }
      },
      image: null,
      verified: false,
      verificationStatus: 'PENDING',
      sourceType: 'ADMIN',
      isDemo: true,
      lastUpdatedAt: new Date().toISOString(),
      tags: [],
      ...data
    };
    list.unshift(item);
    this.setBusinesses(list);
    this.logActivity(`Biznes qo'shildi: ${item.name}`, 'success');
    return item;
  },

  updateBusiness(id, data) {
    const list = this.getBusinesses();
    const i = list.findIndex((b) => b.id === id);
    if (i < 0) return null;
    list[i] = { ...list[i], ...data, lastUpdatedAt: new Date().toISOString() };
    this.setBusinesses(list);
    this.logActivity(`Biznes yangilandi: ${list[i].name}`, 'info');
    return list[i];
  },

  deleteBusiness(id) {
    const list = this.getBusinesses();
    const item = list.find((b) => b.id === id);
    const next = list.filter((b) => b.id !== id);
    this.setBusinesses(next);
    if (item) this.logActivity(`Biznes o'chirildi: ${item.name}`, 'danger');
    return true;
  },

  verifyBusiness(id, status = 'VERIFIED') {
    return this.updateBusiness(id, {
      verificationStatus: status,
      verified: status === 'VERIFIED'
    });
  },

  // News CRUD
  addNews(data) {
    const list = this.getNews();
    const item = {
      id: 'n' + Date.now(),
      slug: (data.title || 'news').toLowerCase().replace(/\s+/g, '-').slice(0, 40),
      publishedAt: new Date().toISOString(),
      source: 'ADMIN',
      isDemo: true,
      verified: true,
      author: 'Admin',
      ...data
    };
    list.unshift(item);
    this.setNews(list);
    this.logActivity(`Yangilik qo'shildi: ${item.title}`, 'success');
    return item;
  },

  updateNews(id, data) {
    const list = this.getNews();
    const i = list.findIndex((n) => n.id === id);
    if (i < 0) return null;
    list[i] = { ...list[i], ...data };
    this.setNews(list);
    this.logActivity(`Yangilik yangilandi`, 'info');
    return list[i];
  },

  deleteNews(id) {
    const list = this.getNews().filter((n) => n.id !== id);
    this.setNews(list);
    this.logActivity(`Yangilik o'chirildi`, 'danger');
    return true;
  },

  // Announcements CRUD
  addAnnouncement(data) {
    const list = this.getAnnouncements();
    const item = {
      id: 'a' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'ACTIVE',
      isDemo: true,
      authorId: 'admin',
      authorName: 'Admin',
      images: [],
      ...data
    };
    list.unshift(item);
    this.setAnnouncements(list);
    this.logActivity(`E'lon qo'shildi: ${item.title}`, 'success');
    return item;
  },

  deleteAnnouncement(id) {
    this.setAnnouncements(this.getAnnouncements().filter((a) => a.id !== id));
    this.logActivity(`E'lon o'chirildi`, 'danger');
    return true;
  },

  // Stats for charts
  getStats() {
    const businesses = this.getBusinesses();
    const byCat = {};
    businesses.forEach((b) => {
      const c = b.categoryLabel || b.category || 'Boshqa';
      byCat[c] = (byCat[c] || 0) + 1;
    });
    const verified = businesses.filter((b) => b.verificationStatus === 'VERIFIED').length;
    const pending = businesses.filter((b) => b.verificationStatus === 'PENDING' || b.verificationStatus === 'UNVERIFIED').length;
    return {
      totalBusinesses: businesses.length,
      verified,
      pending,
      totalNews: this.getNews().length,
      totalAnnouncements: this.getAnnouncements().length,
      totalUsers: this.getUsers().length,
      byCategory: byCat,
      openNow: typeof GCOpenNow !== 'undefined' ? GCOpenNow.filterOpenNow(businesses).length : 0
    };
  }
};