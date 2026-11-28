/**
 * Demo announcements — fictional
 */
const DEMO_ANNOUNCEMENTS = [
  {
    id: 'a1',
    title: 'Demo: iPhone 13 sotiladi',
    category: 'electronics',
    categoryLabel: 'Elektronika',
    price: 4500000,
    currency: 'UZS',
    description: 'Demo e\'lon. Haqiqiy mahsulot emas.',
    phone: '+998 90 111 0001',
    mahalla: 'Markaz',
    images: [],
    authorId: 'demo-user',
    authorName: 'Demo User',
    createdAt: '2026-11-22T10:00:00Z',
    status: 'ACTIVE',
    isDemo: true
  },
  {
    id: 'a2',
    title: 'Demo: 2 xonali kvartira ijaraga',
    category: 'rent',
    categoryLabel: 'Ijara',
    price: 2500000,
    currency: 'UZS',
    description: 'Demo e\'lon — uy-joy. Haqiqiy taklif emas.',
    phone: '+998 90 111 0002',
    mahalla: 'Yangiobod',
    images: [],
    authorId: 'demo-user',
    authorName: 'Demo User',
    createdAt: '2026-11-21T15:00:00Z',
    status: 'ACTIVE',
    isDemo: true
  },
  {
    id: 'a3',
    title: 'Demo: Sotuvchi kerak',
    category: 'job',
    categoryLabel: 'Ish',
    price: null,
    currency: null,
    description: 'Demo ish e\'loni. Haqiqiy vakansiya emas.',
    phone: '+998 90 111 0003',
    mahalla: 'Markaz',
    images: [],
    authorId: 'demo-business',
    authorName: 'Demo Business',
    createdAt: '2026-11-20T09:00:00Z',
    status: 'ACTIVE',
    isDemo: true
  }
];

window.DEMO_ANNOUNCEMENTS = DEMO_ANNOUNCEMENTS;