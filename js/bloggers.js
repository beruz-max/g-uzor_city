/* Filter and render the demo location-based creator directory. */
(function () {
  const grid = document.getElementById('bloggerGrid');
  if (!grid) return;

  const data = window.DEMO_BLOGGERS || [];
  const search = document.getElementById('bloggerSearch');
  const area = document.getElementById('bloggerArea');
  const topic = document.getElementById('bloggerTopic');
  const count = document.getElementById('bloggerCount');

  const render = () => {
    const query = GCHelpers.normalizeSearch(search.value);
    const selectedArea = area.value;
    const selectedTopic = topic.value;
    const results = data.filter((blogger) => {
      const terms = GCHelpers.normalizeSearch([
        blogger.name, blogger.handle, blogger.area, blogger.category,
        blogger.platform, blogger.bio, ...blogger.places
      ].join(' '));
      return (!query || terms.includes(query)) &&
        (selectedArea === 'all' || blogger.area === selectedArea) &&
        (selectedTopic === 'all' || blogger.category === selectedTopic);
    });

    grid.innerHTML = results.map((blogger) => `
      <article class="creator-card creator-${GCHelpers.escapeHtml(blogger.accent)}" data-aos>
        <div class="creator-photo-wrap">
          <a class="creator-photo-link image-detail-link" href="listing-details.html?type=blogger&id=${encodeURIComponent(blogger.id)}" aria-label="${GCHelpers.escapeHtml(blogger.name)} profilini ko‘rish"><img class="creator-photo" src="${GCHelpers.escapeHtml(blogger.image)}" alt="${GCHelpers.escapeHtml(blogger.name)} uchun demo portret" loading="lazy" decoding="async" /><span class="image-open-hint">Profilni ko‘rish ↗</span></a>
          <span class="creator-demo-label">DEMO PROFIL</span>
          <span class="creator-area">⌖ ${GCHelpers.escapeHtml(blogger.area)}</span>
        </div>
        <div class="creator-content">
          <div class="creator-title-row"><div><span class="creator-topic">${GCHelpers.escapeHtml(blogger.category)}</span><h3>${GCHelpers.escapeHtml(blogger.name)}</h3><span class="creator-handle">${GCHelpers.escapeHtml(blogger.handle)}</span></div><span class="creator-followers"><strong>${GCHelpers.escapeHtml(blogger.followers)}</strong><small>demo obunachi</small></span></div>
          <p>${GCHelpers.escapeHtml(blogger.bio)}</p>
          <div class="creator-place-list" aria-label="Kontent joylari">${blogger.places.map((place) => `<span>⌖ ${GCHelpers.escapeHtml(place)}</span>`).join('')}</div>
          <div class="creator-card-footer"><span class="creator-platform">${GCHelpers.escapeHtml(blogger.platform)} · namuna</span><button class="btn btn-secondary btn-sm" type="button" data-blogger-demo>Profil</button></div>
        </div>
      </article>`).join('') || '<div class="market-empty">Mos bloger profili topilmadi. Qidiruv yoki hududni o‘zgartirib ko‘ring.</div>';

    count.textContent = `${results.length} ta demo profil`;
    GCHelpers.initAOS();
  };

  search.addEventListener('input', GCHelpers.debounce(render, 120));
  area.addEventListener('change', render);
  topic.addEventListener('change', render);
  render();

  grid.addEventListener('click', (event) => {
    if (event.target.closest('[data-blogger-demo]')) {
      window.location.href = '../admin/';
    }
  });
})();
