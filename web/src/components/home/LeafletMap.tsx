"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { serviceArea } from "@/lib/site";

const pinHtml =
  '<svg width="32" height="42" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 0C7.2 0 0 7 0 15.7 0 27.5 16 42 16 42s16-14.5 16-26.3C32 7 24.8 0 16 0Z" fill="#BFA15A"/><circle cx="16" cy="15.5" r="6" fill="#090909"/></svg>';

export default function LeafletMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { lat, lng, radiusMeters, zoom } = serviceArea.map;
    const map = L.map(el, {
      center: [lat, lng],
      zoom,
      zoomControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      touchZoom: false,
    });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    const tilePane = map.getPane("tilePane");
    if (tilePane) tilePane.style.filter = "grayscale(1) invert(1) contrast(.9) brightness(.85)";
    L.circle([lat, lng], {
      radius: radiusMeters,
      color: "#BFA15A",
      fillColor: "#BFA15A",
      fillOpacity: 0.18,
      weight: 2,
    }).addTo(map);
    L.marker([lat, lng], {
      icon: L.divIcon({ html: pinHtml, className: "", iconSize: [32, 42], iconAnchor: [16, 42] }),
      interactive: false,
    }).addTo(map);
    return () => {
      map.remove();
    };
  }, []);

  return <div ref={ref} className="relative z-0 h-full min-h-[300px] w-full isolate" role="img" aria-label="Map of the service area around Carrollton, TX" />;
}
