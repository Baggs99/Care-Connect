"use client";

import type { DemoFacility } from "@/types/demo-facility";
import L from "leaflet";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type Props = {
  facilities: DemoFacility[];
  center: { lat: number; lng: number };
};

export default function CareMap({ facilities, center }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: string })._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    });

    const map = L.map(containerRef.current).setView([center.lat, center.lng], 13);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const markers: L.Marker[] = [];
    for (const f of facilities) {
      const m = L.marker([f.lat, f.lng]).addTo(map);
      m.bindPopup(
        `<div class="text-sm"><strong>${escapeHtml(f.name)}</strong><br/><span class="text-slate-600">${escapeHtml(f.careType)}</span></div>`
      );
      markers.push(m);
    }

    if (markers.length === 1) {
      map.setView([facilities[0].lat, facilities[0].lng], 14);
    } else if (markers.length > 1) {
      const fg = L.featureGroup(markers);
      map.fitBounds(fg.getBounds().pad(0.12));
    }

    const t = setTimeout(() => map.invalidateSize(), 150);

    return () => {
      clearTimeout(t);
      map.remove();
      mapRef.current = null;
    };
  }, [facilities, center.lat, center.lng]);

  return (
    <div
      ref={containerRef}
      className="h-full min-h-[280px] w-full rounded-xl border border-slate-200 bg-slate-100 lg:min-h-[min(70vh,560px)]"
    />
  );
}
