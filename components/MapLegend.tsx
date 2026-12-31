import React from 'react';
import { t } from '../language';

const LayersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" />
    </svg>
);

const MapLegend: React.FC = () => (
    <details className="absolute bottom-7 left-3 sm:left-4 z-[999] rounded-lg border border-slate-300 bg-white">
        <summary className="flex items-center gap-2 min-h-10 px-3 cursor-pointer text-sm font-semibold rounded-lg hover:bg-slate-100 focus-visible:outline-2">
            <LayersIcon />
            {t('Legenda', 'Legend')}
        </summary>
        <ul className="border-t border-slate-200 p-3 space-y-2 text-sm">
            <li className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-600" />
                {t('Vermoedelijk geldig', 'Likely valid')}
            </li>
            <li className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-600" />
                {t('Vermoedelijk verlopen', 'Likely expired')}
            </li>
            <li className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-white border border-slate-900" />
                {t('Geldigheid onbekend', 'Validity unknown')}
            </li>
        </ul>
        <p className="max-w-52 px-3 pb-3 text-xs text-slate-700">
            {t('Schatting op basis van het laatste zichtbare publicatiejaar. Intrekkingen zijn niet meegenomen.',
                'Estimated from the latest visible notice year. Revocations are not tracked.')}
        </p>
    </details>
);

export default MapLegend;
