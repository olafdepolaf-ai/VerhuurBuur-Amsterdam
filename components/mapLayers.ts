import * as L from 'leaflet';
import { t } from '../language';

export function addBaseMap(map: L.Map) {
    const cartoKey = import.meta.env.VITE_CARTO_BASEMAP_API_KEY?.trim();
    const tileUrl = cartoKey
        ? `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${encodeURIComponent(cartoKey)}`
        : 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    L.tileLayer(tileUrl, {
        attribution: cartoKey
            ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxNativeZoom: cartoKey ? 20 : 19,
        maxZoom: 20,
        referrerPolicy: 'strict-origin-when-cross-origin'
    }).addTo(map);

    const tilePane = map.getPane('tilePane');
    if (tilePane) {
        tilePane.style.opacity = '0.85';
    }

    L.control.zoom({ position: 'bottomright' }).addTo(map);
}

export function registrationDetails(address: string, years: string[]) {
    const content = document.createElement('div');
    const label = document.createElement('strong');
    label.textContent = address;
    const records = [...new Set(years)].sort().reverse().join(', ');
    content.append(label, document.createElement('br'), `${t('Publicatiejaren', 'Publication years')}: ${records}`);
    return content;
}
