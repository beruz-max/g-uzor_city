/* Interactive demo listings for local markets and transport pages. */
(function () {
  const catalog = window.GC_MARKETPLACE;
  if (!catalog) return;

  const money = (value) => new Intl.NumberFormat('uz-UZ').format(value);
  const safe = (value) => GCHelpers.escapeHtml(value);
  const marketGrid = document.getElementById('marketGrid');
  const productGrid = document.getElementById('productGrid');
  const vehicleGrid = document.getElementById('vehicleGrid');

  if (marketGrid) {
    const search = document.getElementById('marketSearch');
    const filter = document.getElementById('marketFilter');
    const renderMarkets = () => {
      const query = GCHelpers.normalizeSearch(search.value);
      const type = filter.value;
      const matches = catalog.markets.filter((market) => {
        const haystack = GCHelpers.normalizeSearch(`${market.name} ${market.type} ${market.description} ${market.tags.join(' ')}`);
        return (!query || haystack.includes(query)) && (type === 'all' || market.type === type);
      });
      marketGrid.innerHTML = matches.map((market, index) => `
        <article class="market-card market-${safe(market.accent)}" data-aos style="--card-order:${index}">
          <a class="market-card-cover image-detail-link" href="listing-details.html?type=market&id=${encodeURIComponent(catalog.markets.indexOf(market))}" aria-label="${safe(market.name)} tafsilotlarini ko‘rish"><img src="${safe(market.image)}" alt="${safe(market.name)} uchun namunaviy surat" loading="lazy" decoding="async" /><span class="market-illustration">${market.icon}</span><span class="demo-tag">NAMUNA</span><span class="image-open-hint">Batafsil ↗</span></a>
          <div class="market-card-copy"><span class="market-type">${safe(market.type)}</span><h3>${safe(market.name)}</h3><p>${safe(market.description)}</p></div>
          <div class="market-meta"><span>⌖ ${safe(market.area)}</span><span>◷ ${safe(market.hours)}</span></div>
          <div class="market-tags">${market.tags.map((tag) => `<span>${safe(tag)}</span>`).join('')}</div>
          <button class="market-link" type="button" data-demo-contact>Bozor ma’lumotlari <span>↗</span></button>
        </article>`).join('') || '<div class="market-empty">Bu qidiruvga mos bozor topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>';
      GCHelpers.initAOS();
      const count = document.getElementById('marketCount');
      if (count) count.textContent = `${matches.length} ta bozor va savdo bo‘limi`;
    };
    search.addEventListener('input', GCHelpers.debounce(renderMarkets, 120));
    filter.addEventListener('change', renderMarkets);
    renderMarkets();

    const products = document.getElementById('productGrid');
    products.innerHTML = catalog.products.map((item, index) => `
      <article class="product-card" data-aos style="--card-order:${index}">
        <a class="product-photo image-detail-link" href="listing-details.html?type=product&id=${encodeURIComponent(index)}" aria-label="${safe(item.name)} tafsilotlarini ko‘rish"><img src="${safe(item.image)}" alt="${safe(item.name)} namunaviy surati" loading="lazy" decoding="async" /><span>${item.icon}</span><span class="image-open-hint">Batafsil ↗</span></a>
        <div class="product-copy"><span class="product-category">${safe(item.category)}</span>
          <h3>${safe(item.name)}</h3>
          <div class="product-price"><strong>${money(item.price)}</strong><span>so‘m ${safe(item.unit)}</span></div>
          <small>${safe(item.note)} · demo narx</small>
        </div>
      </article>`).join('');
    GCHelpers.initAOS();
  }

  if (vehicleGrid) {
    const search = document.getElementById('vehicleSearch');
    const sort = document.getElementById('vehicleSort');
    const tabs = Array.from(document.querySelectorAll('[data-vehicle-type]'));
    let selectedType = new URLSearchParams(window.location.search).get('type') || 'Sotuv';
    if (!['Barchasi', 'Sotuv', 'Ijara'].includes(selectedType)) selectedType = 'Barchasi';

    const renderVehicles = () => {
      const query = GCHelpers.normalizeSearch(search.value);
      const list = catalog.vehicles.filter((vehicle) => {
        const haystack = GCHelpers.normalizeSearch(`${vehicle.make} ${vehicle.year} ${vehicle.kind} ${vehicle.fuel} ${vehicle.transmission}`);
        return (selectedType === 'Barchasi' || vehicle.kind === selectedType) && (!query || haystack.includes(query));
      });
      if (sort.value === 'low') list.sort((a, b) => a.price - b.price);
      if (sort.value === 'high') list.sort((a, b) => b.price - a.price);
      if (sort.value === 'year') list.sort((a, b) => b.year - a.year);

      vehicleGrid.innerHTML = list.map((vehicle, index) => `
        <article class="vehicle-card" data-aos style="--card-order:${index}">
          <div class="vehicle-art vehicle-${safe(vehicle.accent)}">
            <span class="vehicle-kind">${safe(vehicle.kind)}</span><span class="vehicle-year">${vehicle.year}</span>
            <a class="vehicle-photo-link image-detail-link" href="listing-details.html?type=vehicle&id=${encodeURIComponent(vehicle.id)}" aria-label="${safe(vehicle.make)} e’loni tafsilotlarini ko‘rish"><img class="vehicle-photo" src="${safe(vehicle.image)}" alt="${safe(vehicle.make)} uchun namunaviy avtomobil surati" loading="lazy" decoding="async" /><span class="image-open-hint">E’lonni ko‘rish ↗</span></a>
            <span class="vehicle-art-caption">GUZOR <b>DRIVE</b></span>
          </div>
          <div class="vehicle-info"><div class="vehicle-title-row"><h3>${safe(vehicle.make)}</h3><span>${vehicle.year}</span></div>
            <div class="vehicle-specs"><span>⛽ ${safe(vehicle.fuel)}</span><span>⚙ ${safe(vehicle.transmission)}</span><span>✓ ${safe(vehicle.condition)}</span></div>
            <p>${safe(vehicle.description)}</p>
            <div class="vehicle-card-bottom"><div class="vehicle-price"><strong>${money(vehicle.price)}</strong><span>${safe(vehicle.unit)}</span></div><button class="btn btn-primary btn-sm" type="button" data-demo-contact>So‘rov yuborish</button></div>
          </div>
        </article>`).join('') || '<div class="market-empty">Mos avtomobil topilmadi. Qidiruv yoki filterni o‘zgartiring.</div>';
      const count = document.getElementById('vehicleCount');
      if (count) count.textContent = `${list.length} ta demo e’lon`;
      GCHelpers.initAOS();
    };

    tabs.forEach((tab) => {
      tab.setAttribute('aria-pressed', String(tab.dataset.vehicleType === selectedType));
      tab.addEventListener('click', () => {
        selectedType = tab.dataset.vehicleType;
        tabs.forEach((item) => item.setAttribute('aria-pressed', String(item === tab)));
        renderVehicles();
      });
    });
    search.addEventListener('input', GCHelpers.debounce(renderVehicles, 120));
    sort.addEventListener('change', renderVehicles);
    renderVehicles();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-demo-contact]');
    if (trigger) window.location.href = '../admin/';
  });
})();
