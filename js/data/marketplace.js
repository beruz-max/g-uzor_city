/*
 * GUZOR CITY — demo marketplace catalog.
 * Replace sample contacts, prices, locations, and opening hours with verified listings before launch.
 */
window.GC_MARKETPLACE = {
  markets: [
    { name: "G'uzor dehqon bozori", type: 'Dehqon bozori', icon: '🥬', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=82', description: 'Meva-sabzavot, ko‘katlar, sut mahsulotlari va kundalik oziq-ovqat rastalari.', area: 'G‘uzor tumani', hours: 'Ish vaqtini borishdan oldin tekshiring', accent: 'green', tags: ['Meva-sabzavot', 'Oziq-ovqat'] },
    { name: 'Markaziy savdo rastalari', type: 'Savdo bozori', icon: '🧺', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=82', description: 'Kiyim-kechak, uy-ro‘zg‘or buyumlari va mayda-chuyda mahsulotlar.', area: 'G‘uzor tumani', hours: 'Ish vaqtini borishdan oldin tekshiring', accent: 'blue', tags: ['Kiyim', 'Uy-ro‘zg‘or'] },
    { name: 'Qurilish mollari rastalari', type: 'Qurilish bozori', icon: '🧱', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=82', description: 'Ta’mirlash va qurilish uchun kerakli materiallarni topish bo‘limi.', area: 'G‘uzor tumani', hours: 'Ish vaqtini borishdan oldin tekshiring', accent: 'orange', tags: ['Qurilish', 'Ta’mirlash'] },
    { name: 'Mahalla oziq-ovqat do‘konlari', type: 'Mahalla savdosi', icon: '🛍️', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1000&q=82', description: 'Uyga yaqin kundalik xaridlar uchun do‘kon va mini-marketlar katalogi.', area: 'G‘uzor tumani', hours: 'Do‘konga qarab farq qiladi', accent: 'purple', tags: ['Mini-market', 'Kundalik xarid'] }
  ],
  products: [
    { name: 'Mavsumiy sabzavotlar', category: 'Oziq-ovqat', icon: '🥕', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=78', price: 6000, unit: 'kg dan', note: 'Narx namuna uchun' },
    { name: 'Mahalliy mevalar', category: 'Oziq-ovqat', icon: '🍎', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=78', price: 12000, unit: 'kg dan', note: 'Mavsumga qarab o‘zgaradi' },
    { name: 'Sut mahsulotlari', category: 'Oziq-ovqat', icon: '🥛', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=78', price: 10000, unit: 'dona/litr dan', note: 'Sotuvchidan aniqlashtiring' },
    { name: 'Uy-ro‘zg‘or buyumlari', category: 'Uy-ro‘zg‘or', icon: '🏠', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=78', price: 25000, unit: 'dan', note: 'Mahsulotga qarab' },
    { name: 'Qurilish materiallari', category: 'Qurilish', icon: '🧱', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=78', price: 45000, unit: 'dan', note: 'O‘lcham va turiga qarab' },
    { name: 'Kiyim-kechak', category: 'Kiyim', icon: '👕', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=78', price: 50000, unit: 'dan', note: 'O‘lcham va turiga qarab' }
  ],
  vehicles: [
    { id: 'auto-1', make: 'Chevrolet Cobalt', year: 2021, kind: 'Sotuv', price: 128000000, unit: 'so‘m', fuel: 'Benzin', transmission: 'Avtomat', condition: 'Yaxshi', icon: '🚘', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=82', accent: 'blue', description: 'Kundalik foydalanish uchun qulay sedan. E’lon ma’lumotlari demo.' },
    { id: 'auto-2', make: 'Chevrolet Spark', year: 2019, kind: 'Sotuv', price: 89000000, unit: 'so‘m', fuel: 'Benzin', transmission: 'Mexanika', condition: 'Yaxshi', icon: '🚗', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=82', accent: 'violet', description: 'Ixcham va tejamkor shahar avtomobili. E’lon ma’lumotlari demo.' },
    { id: 'auto-3', make: 'Chevrolet Damas', year: 2022, kind: 'Sotuv', price: 105000000, unit: 'so‘m', fuel: 'Benzin', transmission: 'Mexanika', condition: 'Yaxshi', icon: '🚐', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=82', accent: 'green', description: 'Yuk va yo‘lovchi tashish uchun amaliy variant. E’lon ma’lumotlari demo.' },
    { id: 'auto-4', make: 'Chevrolet Gentra', year: 2020, kind: 'Ijara', price: 450000, unit: 'so‘m / kun', fuel: 'Benzin', transmission: 'Avtomat', condition: 'Kunlik ijara', icon: '🚙', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=82', accent: 'orange', description: 'Kunlik ijara uchun demo e’lon. Shartlarni egasi bilan kelishish kerak.' },
    { id: 'auto-5', make: 'Chevrolet Cobalt', year: 2022, kind: 'Ijara', price: 500000, unit: 'so‘m / kun', fuel: 'Benzin', transmission: 'Avtomat', condition: 'Kunlik ijara', icon: '🚘', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=82', accent: 'blue', description: 'Qisqa muddatli ijara uchun demo e’lon. Shartlarni egasi bilan kelishish kerak.' },
    { id: 'auto-6', make: 'Chevrolet Nexia 3', year: 2018, kind: 'Ijara', price: 380000, unit: 'so‘m / kun', fuel: 'Benzin', transmission: 'Mexanika', condition: 'Kunlik ijara', icon: '🚗', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=82', accent: 'violet', description: 'Byudjetga mos kunlik ijara demo e’loni.' }
  ]
};
