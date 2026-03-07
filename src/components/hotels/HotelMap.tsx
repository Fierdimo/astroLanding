/**
 * HotelMap — interactive Leaflet map for a hotel detail page.
 * Uses OpenStreetMap tiles (no API key required).
 * Rendered client-side only to avoid SSR issues with Leaflet's DOM dependency.
 */
'use client';
import { useEffect, useRef } from 'react';

interface HotelMapProps {
  lat: number;
  lng: number;
  hotelName: string;
  /** Zoom level (default 14) */
  zoom?: number;
}

export default function HotelMap({ lat, lng, hotelName, zoom = 14 }: HotelMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import('leaflet').Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Dynamic import keeps Leaflet out of the SSR bundle
    import('leaflet').then((L) => {
      // Fix default marker icon paths broken by bundlers
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(containerRef.current!, {
        center: [lat, lng],
        zoom,
        scrollWheelZoom: false,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // Custom branded marker
      const icon = L.divIcon({
        className: '',
        html: `<div style="
          background:#1a3a2e;
          border:2px solid #c9a96e;
          border-radius:50% 50% 50% 0;
          width:28px;height:28px;
          transform:rotate(-45deg);
          box-shadow:0 2px 8px rgba(0,0,0,0.3);
        "></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -32],
      });

      L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup(`<strong style="font-family:Georgia,serif;color:#1a3a2e">${hotelName}</strong>`)
        .openPopup();

      mapRef.current = map;
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [lat, lng, hotelName, zoom]);

  return (
    <div
      ref={containerRef}
      className="relative isolate h-64 w-full rounded-xl overflow-hidden shadow-sm sm:h-80"
      aria-label={`Mappa di ${hotelName}`}
      role="application"
    />
  );
}
