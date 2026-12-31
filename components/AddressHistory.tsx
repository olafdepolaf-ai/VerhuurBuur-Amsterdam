import React, { useState } from 'react';
import { locale, t } from '../language';
import statistics from '../data/permitStatistics.json';

const { firstYear, lastYear, total, consecutive } = statistics.addressHistory;

export default function AddressHistory() {
    const [streak, setStreak] = useState(false);
    const counts = streak ? consecutive : total;
    const addresses = counts.reduce((sum, n) => sum + n, 0);
    const peak = Math.max(1, ...total, ...consecutive);
    const rows = counts.map((count, i) => ({
        count,
        label: t(`${i + 1} jaar`, i ? `${i + 1} years` : '1 year'),
    })).reverse();

    return (
        <section id="adressen" aria-labelledby="adressen-title" className="mt-8 rounded-xl border border-slate-200 bg-[#fffcf7] p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p className="text-sm text-slate-600">Amsterdam · {firstYear}–{lastYear}</p>
                    <h2 id="adressen-title" className="mt-1 text-xl font-semibold sm:text-2xl">{t('Hoe vaak komt hetzelfde adres terug?', 'How often does the same address appear?')}</h2>
                </div>
                <label className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                    {t('Tel jaren', 'Count years')}
                    <select className="rounded-lg border border-slate-300 bg-[#fffcf7] px-3 py-2 focus-visible:outline-[#d75c2e]"
                        value={streak ? 'consecutive' : 'total'} onChange={event => setStreak(event.target.value === 'consecutive')}>
                        <option value="total">{t('In totaal', 'In total')}</option>
                        <option value="consecutive">{t('Aaneengesloten', 'Consecutive')}</option>
                    </select>
                </label>
            </div>
            <p className="mt-3 text-sm leading-6" aria-live="polite">
                {t(`In ${lastYear} is voor ${addresses.toLocaleString(locale)} adressen een verleende vergunning gepubliceerd.`,
                    `In ${lastYear}, permit grants were published for ${addresses.toLocaleString(locale)} addresses.`)}{' '}
                {streak ? t(`We tellen vanaf ${lastYear} terug tot het eerste jaar zonder publicatie.`, `We count back from ${lastYear} until the first year without a notice.`)
                    : t('Elk jaar met een publicatie telt één keer, ook als er jaren tussenuit vallen.', 'Each year with a notice counts once, even if there are gaps.')}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
                {t('Een adres met een vergunning uit 2027 kan in 2028 uit de telling vallen als er geen nieuwe publicatie is. De vergunning kan dan nog wel geldig zijn.',
                    'An address with a 2027 permit may drop out of the 2028 count if there is no new notice, even while the permit is still valid.')}
            </p>
            <div aria-hidden="true" className="mt-6 grid grid-cols-5 gap-2 border-b border-slate-300 sm:gap-6">
                {rows.map(({ label, count }) => (
                    <div key={label} className="flex h-44 flex-col items-center justify-end">
                        <span className="mb-1 text-xs font-semibold tabular-nums sm:text-base">{count.toLocaleString(locale)}</span>
                        <div className="w-4/5 max-w-24 rounded-t-sm bg-red-600" style={{ height: `${count / peak * 80}%` }} />
                    </div>
                ))}
            </div>
            <div aria-hidden="true" className="mb-6 mt-2 grid grid-cols-5 gap-2 text-center text-xs font-semibold sm:gap-6 sm:text-sm">
                {rows.map(({ label }) => <span key={label}>{label}</span>)}
            </div>
            <table className="w-full text-right text-sm tabular-nums">
                <caption className="sr-only">{streak ? t('Aaneengesloten jaren', 'Consecutive years') : t('Jaren in totaal', 'Total years')}</caption>
                <thead className="bg-[#f8f3e8]">
                    <tr><th className="p-2 text-left">{t('Jaren', 'Years')}</th><th className="p-2">{t('Adressen', 'Addresses')}</th><th className="p-2">{t('Aandeel', 'Share')}</th></tr>
                </thead>
                <tbody>
                    {rows.map(({ label, count }) => (
                        <tr key={label} className="border-b border-slate-100">
                            <th scope="row" className="p-2 text-left font-medium">{label}</th>
                            <td className="p-2">{count.toLocaleString(locale)}</td>
                            <td className="p-2">{addresses ? (count / addresses).toLocaleString(locale, { style: 'percent', maximumFractionDigits: 1 }) : '—'}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot className="font-semibold"><tr><th scope="row" className="p-2 text-left">{t('Totaal', 'Total')}</th><td className="p-2">{addresses.toLocaleString(locale)}</td><td className="p-2">{addresses ? '100%' : '—'}</td></tr></tfoot>
            </table>
            <p className="mt-3 text-xs leading-5 text-slate-600">{t(
                'We vergelijken straat, huisnummer en toevoeging. Afwijkende schrijfwijzen kunnen de telling beïnvloeden. Een publicatie zegt niet of de vergunning nog geldig is of de woning is verhuurd.',
                'We match street, house number and suffix. Spelling variations may affect totals. A notice does not confirm current validity or actual rentals.')}</p>
        </section>
    );
}
