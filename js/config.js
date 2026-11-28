/**
 * GUZOR CITY — Configuration
 * Demo mode by default. Switch to production when backend is ready.
 */
const GC_CONFIG = {
  APP_NAME: 'GUZOR CITY',
  SLOGAN: 'Your City. Your Life. Your GUZOR.',
  VERSION: '1.0.0',
  MODE: 'demo', // 'demo' | 'production'
  API_BASE: '/api/v1',
  TIMEZONE: 'Asia/Tashkent',
  DEFAULT_LANG: 'uz',
  SUPPORTED_LANGS: ['uz', 'ru', 'en'],

  // Guzor approximate center (demo coordinates)
  MAP_CENTER: [38.6205, 66.2481],
  MAP_ZOOM: 13,
  MAP_MAX_ZOOM: 18,

  // OpenStreetMap tiles
  TILE_URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  TILE_ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',

  // Storage keys
  STORAGE: {
    LANG: 'gc_lang',
    USER: 'gc_user',
    FAVORITES: 'gc_favorites',
    SEARCH_HISTORY: 'gc_search_history',
    THEME: 'gc_theme',
    NOTIFICATIONS: 'gc_notifications'
  },

  // Demo accounts (NEVER use in production)
  DEMO_ACCOUNTS: {
    user: { email: 'user@guzor.demo', password: 'demo123', role: 'user', name: 'Demo User' },
    business: { email: 'business@guzor.demo', password: 'demo123', role: 'business_owner', name: 'Demo Business Owner' },
    admin: { email: 'admin@guzor.demo', password: 'admin123', role: 'admin', name: 'Demo Admin' },
    moderator: { email: 'mod@guzor.demo', password: 'mod123', role: 'moderator', name: 'Demo Moderator' }
  },

  PAGINATION: {
    DEFAULT_LIMIT: 12,
    MAX_LIMIT: 50
  },

  SEARCH: {
    DEBOUNCE_MS: 300,
    MIN_CHARS: 2,
    MAX_RESULTS: 20
  }
};

// Freeze config in production feel
Object.freeze(GC_CONFIG);
Object.freeze(GC_CONFIG.STORAGE);
Object.freeze(GC_CONFIG.DEMO_ACCOUNTS);
Object.freeze(GC_CONFIG.PAGINATION);
Object.freeze(GC_CONFIG.SEARCH);