"use client";

import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

// ایمپورت آیکون‌ها (لازم برای درست کار کردن در Next.js)
import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerIcon2xUrl from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";

export default function Map() {
    useEffect(() => {
        import("leaflet").then((L) => {
            // ست کردن آیکون پیش‌فرض
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: markerIcon2xUrl,
                iconUrl: markerIconUrl,
                shadowUrl: markerShadowUrl,
            });

            // ساخت مپ
            const map = L.map("map").setView([35.700105, 51.400394], 14);

            L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
                maxZoom: 18,
                attribution: "&copy; OpenStreetMap",
            }).addTo(map);

            // مارکر با آیکون
            L.marker([35.700105, 51.400394])
                .addTo(map)
                .bindPopup("<b>foodie</b>")
                .openPopup();
        });
    }, []);

    return <div id="map" style={{ height: 345 }} />;
}
