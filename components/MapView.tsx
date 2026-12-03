'use client';

import 'leaflet/dist/leaflet.css';
import type * as Leaflet from 'leaflet';
import { useEffect, useRef } from 'react';
import { hq, type Location } from '@/lib/site';

type Props = { locations: Location[]; selected: string | null; onSelect: (name: string) => void; zoom?: number };

const pinHtml = (active: boolean) =>
  active
    ? `<span class="tg-pin tg-pin--active"><span class="tg-pin__pulse"></span><svg viewBox="0 0 24 32" width="34" height="46"><path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 32 12 32s12-11.2 12-20.1C24 5.3 18.6 0 12 0z" fill="#FC6E08"/><circle cx="12" cy="11.5" r="4.6" fill="#fff"/></svg></span>`
    : `<span class="tg-pin"><span class="tg-dot"></span></span>`;

export default function MapView({ locations, selected, onSelect }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<Leaflet.Map | null>(null);
  const L = useRef<typeof Leaflet | null>(null);
  const layer = useRef<Leaflet.LayerGroup | null>(null);
  const markers = useRef<Record<string, Leaflet.Marker>>({});
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // init once
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const lib = await import('leaflet');
      if (cancelled || !el.current || map.current) return;
      L.current = lib;
      const m = lib.map(el.current, { zoomControl: false, scrollWheelZoom: false, attributionControl: true }).setView([-33.8, 151.0], 10);
      lib.control.zoom({ position: 'bottomright' }).addTo(m);
      const tiles = lib
        .tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          subdomains: 'abc',
          maxZoom: 18,
          className: 'tg-tiles',
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        })
        .addTo(m);

      // Fallback basemap if street tiles can't load (offline, blocked networks)
      let loaded = 0;
      let errors = 0;
      let fellBack = false;
      tiles.on('tileload', () => loaded++);
      tiles.on('tileerror', async () => {
        errors++;
        if (fellBack || loaded > 0 || errors < 3) return;
        fellBack = true;
        m.removeLayer(tiles);
        el.current?.classList.add('tg-fallback');
        try {
          const res = await fetch(new URL('geo/land.json', document.baseURI).href);
          const geo = await res.json();
          lib.geoJSON(geo, { style: { color: '#c9bfae', weight: 1, fillColor: '#F3EEE6', fillOpacity: 1 }, interactive: false }).addTo(m).bringToBack();
          m.attributionControl.addAttribution('Coastline: Natural Earth');
        } catch {}
      });

      // HQ marker
      lib
        .marker([hq.lat, hq.lng], {
          icon: lib.divIcon({ className: '', html: '<span class="tg-hq">T</span>', iconSize: [36, 36], iconAnchor: [18, 18] }),
          zIndexOffset: 500,
          keyboard: false,
        })
        .bindTooltip(hq.name, { direction: 'top', offset: [0, -16] })
        .addTo(m);

      layer.current = lib.layerGroup().addTo(m);
      map.current = m;
      // trigger first render of markers
      el.current.dispatchEvent(new Event('tg-ready'));
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // (re)draw markers when the list changes
  useEffect(() => {
    const draw = () => {
      const lib = L.current;
      const m = map.current;
      if (!lib || !m || !layer.current) return;
      layer.current.clearLayers();
      markers.current = {};
      for (const loc of locations) {
        const mk = lib
          .marker([loc.lat, loc.lng], { icon: lib.divIcon({ className: '', html: pinHtml(loc.name === selected), iconSize: [34, 46], iconAnchor: [17, 46] }), title: loc.name, riseOnHover: true })
          .bindTooltip(`<strong>${loc.name}</strong><br/><span>${loc.region}</span>`, { direction: 'top', offset: [0, -40], className: 'tg-tip' })
          .on('click', () => onSelectRef.current(loc.name));
        mk.addTo(layer.current);
        markers.current[loc.name] = mk;
      }
      const sel = selected ? locations.find((l) => l.name === selected) : undefined;
      if (sel) m.setView([sel.lat, sel.lng], m.getZoom() > 12 ? m.getZoom() : 12, { animate: false });
      else if (locations.length) {
        if (locations.length === 1) m.flyTo([locations[0].lat, locations[0].lng], 11, { duration: 1 });
        else m.flyToBounds(lib.latLngBounds(locations.map((l) => [l.lat, l.lng] as [number, number])), { padding: el.current && el.current.clientWidth < 500 ? [24, 24] : [50, 50], duration: 1, maxZoom: 11 });
      }
    };
    draw();
    const node = el.current;
    node?.addEventListener('tg-ready', draw);
    return () => node?.removeEventListener('tg-ready', draw);
  }, [locations, selected]);

  // fly to the selected suburb
  useEffect(() => {
    const m = map.current;
    const loc = locations.find((l) => l.name === selected);
    if (!m || !loc) return;
    m.flyTo([loc.lat, loc.lng], 13, { duration: 1.2 });
    markers.current[loc.name]?.setZIndexOffset(1000);
  }, [selected, locations]);

  return <div ref={el} className="h-full w-full" role="region" aria-label="Map of service locations" />;
}
