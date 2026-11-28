# GUZOR CITY — Digital City Ecosystem

**Your City. Your Life. Your GUZOR.**

G'uzor tumani (Qashqadaryo) uchun professional raqamli shahar platformasi.

## Ishga tushirish

```bash
cd GUZOR-CITY
python -m http.server 8080
```

Brauzer: **http://localhost:8080**

Admin panel: **http://localhost:8080/admin/** yoki `/admin/login.html`

## Admin kirish

| Login | Parol |
|-------|-------|
| **norsafarov** | **behruzcr7** |

Admin panelda:
- Dashboard + Chart.js diagrammalar
- Bizneslar: qo'shish, tahrirlash, o'chirish, tasdiqlash
- Yangiliklar CRUD
- E'lonlar CRUD
- Foydalanuvchilar ro'yxati
- Faollik (audit) logi

Ma'lumotlar LocalStorage da saqlanadi (demo). Sahifani yangilaganda o'zgarishlar qoladi.

## Boshqa demo hisoblar

- user@guzor.demo / demo123
- business@guzor.demo / demo123

## Texnologiyalar

HTML5 · CSS3 · Vanilla JS · Leaflet · Chart.js · LocalStorage

## Asosiy modullar

- Home, Open Now (Asia/Tashkent), Interactive Map
- Mahalliy bozorlar va namunaviy mahsulot narxlari: `pages/local-market.html`
- Avtomobil sotuv/ijara katalogi, qidiruv va narx saralash: `pages/transport.html`
- Hudud va mavzu bo'yicha blogerlar demo katalogi: `pages/bloggers.html`
- Business catalog + details
- Global search, i18n (UZ/RU/EN)
- User & Business dashboards
- Full Admin Control Center

## Eslatma

Barcha kontent DEMO. Bozor manzili/ish vaqti, mahsulot narxlari, avtomobil takliflari va bloger profillari haqiqiy yoki tasdiqlangan ma'lumotlar emas; ishga tushirishdan oldin mahalliy manbalar, sotuvchilar va profil egalarining roziligi bilan tekshirish kerak.
Production uchun REST API va server-side auth kerak.
