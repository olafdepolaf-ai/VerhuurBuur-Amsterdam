import React, { useRef } from 'react';
import ChangesNotice from './ChangesNotice';
import AddressSearch from './AddressSearch';
import FAQSection from './FAQSection';
import TrendChart from './TrendChart';
import { AmsterdamHeartIcon, VerhuurRadarIcon } from './Icons';
import { AddressResult } from '../types';
import type { RecentPermit } from '../services/apiService';
import { language, locale, t } from '../language';
import LanguageSwitch from './LanguageSwitch';

const OVERHEID_SEARCH_URL = "https://zoek.officielebekendmakingen.nl/resultaten?q=(c.product-area==%22officielepublicaties%22)and(((w.publicatienaam==%22Tractatenblad%22))or((w.publicatienaam==%22Staatsblad%22))or((w.publicatienaam==%22Staatscourant%22))or((w.publicatienaam==%22Gemeenteblad%22))or((w.publicatienaam==%22Provinciaal%20blad%22))or((w.publicatienaam==%22Waterschapsblad%22))or((w.publicatienaam==%22Blad%20gemeenschappelijke%20regeling%22)))and(cql.textAndIndexes=%22vakantieverhuur%22%20and%20cql.textAndIndexes=%22amsterdam%22)%20AND%20dt.creator==%22Amsterdam%22&zv=vakantieverhuur+amsterdam&pg=10&col=AlleBekendmakingen&svel=Publicatiedatum&svol=Aflopend&sf=po%7cAmsterdam";

interface LandingPageProps {
    recentPermits: RecentPermit[];
    recentStatus: 'updating' | 'ready' | 'offline';
    currentYearRecordCount: number | null;
    onAddressSelect: (addr: AddressResult) => void;
    onUseLocation: () => void;
    onRecentPermitClick: (address: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({
    recentPermits,
    recentStatus,
    currentYearRecordCount,
    onAddressSelect,
    onUseLocation,
    onRecentPermitClick,
}) => {
    const changes = useRef<HTMLDetailsElement>(null);
    const readChanges = () => {
        const item = changes.current;
        if (!item) return;
        item.open = true;
        item.querySelector('summary')?.focus({ preventScroll: true });
        item.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
            block: 'start'
        });
    };
    const formatDate = (d: string) =>
        new Date(`${d}T12:00:00`).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="fixed top-3 right-3 sm:top-4 sm:right-4 z-[3500]"><LanguageSwitch /></div>
            <div className="min-h-full flex flex-col items-center px-4 py-6 sm:px-6">
                <div className="w-full max-w-2xl text-center flex-grow pt-10 mx-auto">
                    <div className="mb-6 flex items-center justify-center gap-3">
                        <VerhuurRadarIcon className="w-10 h-10 sm:w-16 sm:h-16" />
                        <h1 className="text-3xl sm:text-6xl font-bold whitespace-nowrap">
                            <span className="text-slate-900">Verhuur</span>
                            <span className="text-red-600">Buur</span>
                        </h1>
                    </div>
                    <h2 className="text-base sm:text-lg text-slate-700 mb-6 text-balance font-normal">
                        {t('Bekijk vergunningen voor vakantieverhuur in jouw Amsterdamse buurt', 'Find holiday rental permits in your Amsterdam neighbourhood')}
                    </h2>
                    <AddressSearch
                        onAddressSelect={onAddressSelect}
                        onUseLocation={onUseLocation}
                    />
                    <ChangesNotice onRead={readChanges} />
                    <section className="mt-8 text-left">
                        <div className="flex items-center justify-between gap-2 mb-2">
                            <h3 className="font-semibold">{t('Laatste publicaties', 'Latest notices')}</h3>
                            <a
                                href={OVERHEID_SEARCH_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={t('Bekijk alle vergunningen op Officiële Bekendmakingen', 'View all permits on the official Dutch publication site')}
                                className="inline-flex items-center gap-1 py-1 text-sm text-slate-700 hover:underline focus-visible:outline-2"
                            >
                                {t('Zie meer', 'See more')}
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 4h6v6m0-6L10 14m0-9H5v14h14v-5" />
                                </svg>
                            </a>
                        </div>
                        <ul className="bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
                            {recentPermits.map((p, index) => (
                                <li key={index}>
                                    <button
                                        type="button"
                                        onClick={() => onRecentPermitClick(p.address)}
                                        className="flex w-full min-h-12 items-center justify-between gap-3 px-4 sm:px-6 py-3 text-left text-sm cursor-pointer hover:bg-red-50 focus-visible:outline-2 focus-visible:-outline-offset-2"
                                    >
                                        <span className="font-semibold break-words min-w-0">{p.address}</span>
                                        <time dateTime={p.date} className="shrink-0 text-xs sm:text-sm text-slate-600 tabular-nums">{formatDate(p.date)}</time>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        {recentStatus !== 'ready' && (
                            <p role="status" className="mt-2 text-xs text-slate-700">
                                {recentStatus === 'updating'
                                    ? t('Laatste publicaties controleren…', 'Checking for new publications…')
                                    : t('Bijwerken lukt nu niet. Je ziet de laatst bekende vergunningen.', 'Update unavailable. Showing the last known permits.')}
                            </p>
                        )}
                    </section>
                    <TrendChart currentYearRecordCount={currentYearRecordCount} />
                    <a href={`/statistieken?lang=${language}`} className="mt-4 inline-block text-sm font-semibold text-slate-700 underline underline-offset-4 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-red-600">
                        {t('Bekijk cijfers per wijk', 'Explore figures by neighbourhood')} →
                    </a>
                    <FAQSection changesRef={changes} />
                </div>
                <footer className="w-full mt-16 pb-10 pt-8 border-t border-slate-200">
                    <div className="flex flex-col items-center gap-1 text-sm text-slate-500">
                        <a
                            href="https://repository.overheid.nl/sru"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-slate-800 transition-colors"
                        >
                            {t('Vergunningsdata: Overheid.nl', 'Permit data: Overheid.nl')}
                        </a>
                        <span className="flex items-center gap-1.5 mt-2 whitespace-nowrap text-xs">
                            Made with <AmsterdamHeartIcon className="w-3.5 h-3.5" /> in Amsterdam by{' '}
                            <a
                                href="https://www.linkedin.com/in/olaflemmers/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap"
                            >
                                Olaf Lemmers
                            </a>
                        </span>
                        <div className="flex items-center gap-3 mt-1">
                            <a href={language === 'en' ? '/privacy.html#en' : '/privacy.html'} className="hover:text-slate-800">Privacy</a>
                            <span className="text-slate-300">·</span>
                            <a href="https://github.com/olafdepolaf-ai/VerhuurBuur-Amsterdam" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800 transition-colors">GitHub</a>
                            <span className="text-slate-300">·</span>
                            <a href="https://www.linkedin.com/in/olaflemmers/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800 transition-colors">LinkedIn</a>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default LandingPage;
