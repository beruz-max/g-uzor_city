/**
 * GUZOR CITY — Leaflet Map Module
 */
const GCMap = {
  map: null,
  markers: [],
  markerLayer: null,

  init(containerId, options = {}) {
    const el = document.getElementById(containerId);
    if (!el || typeof L === 'undefined') {
      console.warn('Leaflet or container missing');
      return null;
    }

    this.map = L.map(containerId, {
      center: options.center || GC_CONFIG.MAP_CENTER,
      zoom: options.zoom || GC_CONFIG.MAP_ZOOM,
      maxZoom: GC_CONFIG.MAP_MAX_ZOOM,
      zoomControl: true
    });

    L.tileLayer(GC_CONFIG.TILE_URL, {
      attribution: GC_CONFIG.TILE_ATTRIBUTION,
      maxZoom: GC_CONFIG.MAP_MAX_ZOOM
    }).addTo(this.map);

    this.markerLayer = L.layerGroup().addTo(this.map);
    return this.map;
  },

  clearMarkers() {
    if (this.markerLayer) this.markerLayer.clearLayers();
    this.markers = [];
  },

  addBusinessMarkers(businesses, onClick) {
    this.clearMarkers();
    const bounds = [];

    businesses.forEach((b) => {
      if (b.latitude == null || b.longitude == null) return;
      const latlng = [b.latitude, b.longitude];
      bounds.push(latlng);

      const status = GCOpenNow.getStatus(b);
      const icon = L.divIcon({
        className: 'custom-marker-wrap',
        html: `<div class="custom-marker" style="background:${status.status === 'OPEN' ? '#20C982' : '#2583FF'}"><span></span></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -28]
      });

      const marker = L.marker(latlng, { icon }).addTo(this.markerLayer);
      const base = GCHelpers.basePath();
      const popup = `
        <div style="min-width:180px">
          <strong>${GCHelpers.escapeHtml(b.name)}</strong>
          <div style="margin:4px 0;font-size:12px;color:#91A2BB">${GCHelpers.escapeHtml(b.categoryLabel || '')}</div>
          ${GCOpenNow.renderBadge(b)}
          <div style="margin-top:8px">
            <a href="${base}pages/business-details.html?id=${b.id}" style="color:#00B7FF;font-size:13px">Batafsil →</a>
          </div>
        </div>`;
      marker.bindPopup(popup);
      if (onClick) marker.on('click', () => onClick(b));
      this.markers.push({ marker, business: b });
    });

    if (bounds.length > 1) {
      try {
        this.map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
      } catch (_) {}
    }
  },

  focusBusiness(id) {
    const found = this.markers.find((m) => m.business.id === id);
    if (found) {
      this.map.setView(found.marker.getLatLng(), 16);
      found.marker.openPopup();
    }
  },

  locateUser() {
    if (!navigator.geolocation) {
      GCHelpers.toast('Geolocation qo\'llab-quvvatlanmaydi', 'warning');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        this.map.setView([latitude, longitude], 15);
        L.circleMarker([latitude, longitude], {
          radius: 8,
          color: '#00B7FF',
          fillColor: '#00B7FF',
          fillOpacity: 0.6
        }).addTo(this.map).bindPopup('Sizning joylashuvingiz (taxminiy)');
        GCHelpers.toast('Joylashuv aniqlandi', 'success');
      },
      () => GCHelpers.toast('Joylashuvga ruxsat berilmadi', 'warning'),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }
};