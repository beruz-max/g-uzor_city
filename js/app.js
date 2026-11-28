/**
 * GUZOR CITY — Main Application Bootstrap
 */
const GCApp = {
  async init() {
    // Load i18n
    if (typeof GCi18n !== 'undefined') {
      await GCi18n.init();
    }

    // Header interactions
    this.initHeader();
    this.initMobileNav();
    this.initLangSwitcher();
    this.initUserMenu();

    // Global search
    if (typeof GCSearch !== 'undefined') {
      GCSearch.initUI();
    }

    // AOS
    GCHelpers.initAOS();

    // Hide loader
    GCHelpers.hideLoader();

    // Demo banner if needed
    this.showDemoNotice();
  },

  initHeader() {
    // Active nav link
    const path = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href && path.includes(href.replace('../', '').replace('./', ''))) {
        link.classList.add('active');
      }
    });
  },

  initMobileNav() {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.mobile-nav');
    if (btn && nav) {
      btn.addEventListener('click', () => {
        nav.classList.toggle('active');
        btn.innerHTML = nav.classList.contains('active')
          ? GCHelpers.icon('x', 22)
          : GCHelpers.icon('menu', 22);
      });
    }
  },

  initLangSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const dd = btn.parentElement.querySelector('.lang-dropdown');
        dd?.classList.toggle('active');
      });
    });
    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        GCi18n.setLang(opt.dataset.lang);
        document.querySelectorAll('.lang-dropdown').forEach((d) => d.classList.remove('active'));
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.lang-dropdown').forEach((d) => d.classList.remove('active'));
    });
  },

  initUserMenu() {
    const user = GCAuth.getUser();
    const guestEls = document.querySelectorAll('[data-auth="guest"]');
    const userEls = document.querySelectorAll('[data-auth="user"]');
    const nameEls = document.querySelectorAll('[data-user-name]');

    if (user) {
      guestEls.forEach((el) => el.classList.add('hidden'));
      userEls.forEach((el) => el.classList.remove('hidden'));
      nameEls.forEach((el) => {
        el.textContent = user.name || user.email;
      });
      document.querySelectorAll('.user-avatar').forEach((av) => {
        av.textContent = (user.name || 'U').charAt(0).toUpperCase();
      });
    } else {
      guestEls.forEach((el) => el.classList.remove('hidden'));
      userEls.forEach((el) => el.classList.add('hidden'));
    }

    document.querySelectorAll('.user-avatar, .user-menu-trigger').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el.closest('.user-menu')?.querySelector('.user-dropdown')?.classList.toggle('active');
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.user-dropdown').forEach((d) => d.classList.remove('active'));
    });

    document.querySelectorAll('[data-logout]').forEach((btn) => {
      btn.addEventListener('click', () => GCAuth.logout());
    });
  },

  showDemoNotice() {
    if (sessionStorage.getItem('gc_demo_notice')) return;
    // Subtle notice once per session
    setTimeout(() => {
      GCHelpers.toast('Demo rejim: barcha ma\'lumotlar namuna. Haqiqiy emas.', 'info', 5000);
      sessionStorage.setItem('gc_demo_notice', '1');
    }, 1500);
  },

  // Render business card HTML
  renderBusinessCard(b, basePath = '') {
    const status = GCOpenNow.getStatus(b);
    const fav = GCStorage.isFavorite(b.id);
    const categoryPhotos = {
      supermarket: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
      pharmacy: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=80',
      restaurant: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
      autoservice: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80',
      bank: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
      fuel: 'https://images.unsplash.com/photo-1545262810-77515befe149?auto=format&fit=crop&w=900&q=80',
      beauty: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80'
    };
    const photo = b.image || categoryPhotos[b.category] || categoryPhotos.supermarket;
    return `
      <article class="card business-card hover-lift" data-aos>
        <div class="business-card-image">
          <a class="business-image-link" href="${basePath}pages/business-details.html?id=${encodeURIComponent(b.id)}" aria-label="${GCHelpers.escapeHtml(b.name)} tafsilotlarini ko‘rish">
            <img src="${GCHelpers.escapeHtml(photo)}" alt="${GCHelpers.escapeHtml(b.name)} uchun namunaviy surat" loading="lazy" decoding="async" onerror="this.style.display='none'" />
            <span class="image-open-hint">Batafsil ↗</span>
          </a>
          <div style="position:absolute;top:10px;left:10px">${GCOpenNow.renderBadge(b)}</div>
        </div>
        <div class="business-card-body">
          <h3 class="business-card-title">
            <a href="${basePath}pages/business-details.html?id=${b.id}">${GCHelpers.escapeHtml(b.name)}</a>
          </h3>
          <div class="business-card-meta">
            <span>${GCHelpers.escapeHtml(b.categoryLabel || '')}</span>
            ${b.mahalla ? `<span>· ${GCHelpers.escapeHtml(b.mahalla)}</span>` : ''}
          </div>
          ${b.rating > 0 ? `<div>${GCHelpers.renderStars(b.rating)}</div>` : ''}
          <div class="business-card-footer">
            <span class="text-xs text-muted">${b.isDemo ? 'DEMO' : ''}</span>
            <button class="btn btn-ghost btn-sm" onclick="GCApp.toggleFav('${b.id}', this)" title="Sevimli">
              ${fav ? '♥' : '♡'}
            </button>
          </div>
        </div>
      </article>`;
  },

  toggleFav(id, btn) {
    const added = GCStorage.toggleFavorite(id);
    if (btn) btn.textContent = added ? '♥' : '♡';
    GCHelpers.toast(added ? 'Sevimlilarga qo\'shildi' : 'Sevimlilardan olib tashlandi', 'success');
  }
};

// Boot
document.addEventListener('DOMContentLoaded', () => {
  GCApp.init();
});