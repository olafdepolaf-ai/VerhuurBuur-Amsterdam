import React, { useState } from 'react';
import { PermitRecord } from '../types';
import { PERMIT_YEARS } from '../constants';
import { t } from '../language';

interface StatsWidgetProps { permits: PermitRecord[]; }

const StatsWidget: React.FC<StatsWidgetProps> = ({ permits }) => {
    const [isOpen, setIsOpen] = useState(false);
    const counts = PERMIT_YEARS.reduce((acc, year) => ({ ...acc, [year]: permits.filter(p => p.date.startsWith(String(year))).length }), {} as Record<number, number>);

    return (
        <div className="bg-white rounded-lg border border-slate-300 overflow-hidden">
            <button aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="w-full px-3 min-h-10 hover:bg-slate-100 focus-visible:-outline-offset-2 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold">{t('Registraties per jaar', 'Records by year')}</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 text-slate-600 ${isOpen ? 'rotate-180' : ''}`}><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
            </button>
            {isOpen && (
                <table className="w-full border-t border-slate-200 text-sm tabular-nums">
                    <tbody>
                        {PERMIT_YEARS.map(year => (
                            <tr key={year}>
                                <th scope="row" className="px-3 py-1 text-left font-normal text-slate-600">{year}</th>
                                <td className="px-3 text-right font-semibold">{counts[year]}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};
export default StatsWidget;
