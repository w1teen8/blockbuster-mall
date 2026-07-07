"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useMall } from "@/hooks/useMall";

export function MallLocationMap() {
  const { info, theme } = useMall();

  const icon = L.divIcon({
    className: "mall-map-pin",
    html: `<div style="
      width: 30px; height: 30px; border-radius: 999px 999px 999px 0;
      background: ${theme.colors.primary};
      transform: rotate(45deg);
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 3px 10px rgba(0,0,0,0.35);
      border: 2px solid ${theme.colors.card};
    "></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 28],
  });

  return (
    <div className="h-56 w-full overflow-hidden rounded-[var(--radius-card)]" style={{ border: "1px solid var(--border)" }}>
      <MapContainer
        center={[info.coords.lat, info.coords.lng]}
        zoom={15}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[info.coords.lat, info.coords.lng]} icon={icon}>
          <Popup>{info.name}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
