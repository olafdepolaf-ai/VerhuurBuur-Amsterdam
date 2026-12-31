import React, { useEffect, useRef } from 'react';
import * as L from 'leaflet';
import statistics from '../data/permitStatistics.json';
import { language, t } from '../language';
import { addBaseMap, registrationDetails } from './mapLayers';

const { firstYear, lastYear } = statistics.addressHistory;
const years = statistics.years.filter(year => year >= firstYear && year <= lastYear).map(String);
const points = statistics.fiveYearPoints;

// Apartments can have identical coordinates, even at maximum zoom.
const locations = new Map<string, { lat: number; lng: number; addresses: string[] }>();
for (const { lat, lng, address } of points) {
    const key = `${lat},${lng}`;
    const location = locations.get(key) ?? { lat, lng, addresses: [] };
    location.addresses.push(address);
    locations.set(key, location);
}

export default function FiveYearMap() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!container.current || !points.length) return;
        const map = L.map(container.current, { zoomControl: false, scrollWheelZoom: false, zoomSnap: 0.25 });
        map.fitBounds(L.latLngBounds(points), { padding: [18, 18], maxZoom: 16 });
        addBaseMap(map);
        for (const { lat, lng, addresses } of locations.values()) {
            const marker = L.circleMarker([lat, lng], {
                radius: 5, weight: 1, color: '#fff', fillColor: '#d75c2e', fillOpacity: 1,
            }).addTo(map);
            const details = () => registrationDetails(addresses.join(' · '), years);
            marker.bindTooltip(details, { className: 'history-tip', offset: [6, 0] });
            marker.bindPopup(details, { maxWidth: 240 });
            marker.on('mouseover', () => marker.setStyle({ color: '#17304d', weight: 3 }));
            marker.on('mouseout', () => marker.setStyle({ color: '#fff', weight: 1 }));
            marker.on('popupopen', () => marker.closeTooltip());
        }
        return () => { map.remove(); };
    }, [language]);

    if (!points.length) return null;
    return (
        <figure id="vijfjaarskaart" className="isolate mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-[#fffcf7]">
            <div ref={container} className="h-[360px] sm:h-[480px]" role="region" aria-labelledby="kaartbijschrift" />
            <figcaption id="kaartbijschrift" className="border-t border-slate-200 p-4 text-sm leading-6 sm:px-6">
                <strong>{t(`${points.length} adressen met elk jaar een publicatie over een verleende vergunning (${firstYear}–${lastYear}).`,
                    `${points.length} addresses with a permit grant notice every year (${firstYear}–${lastYear}).`)}</strong>{' '}
                {t('Een jaar zonder publicatie onderbreekt de reeks, ook als de vergunning doorloopt.',
                    'A year without a notice breaks the streak even if the permit remains valid.')}{' '}
                {t('Beweeg over een stip of tik erop voor het adres en de jaren.', 'Hover over a dot or tap it to see the address and years.')}
            </figcaption>
        </figure>
    );
}
