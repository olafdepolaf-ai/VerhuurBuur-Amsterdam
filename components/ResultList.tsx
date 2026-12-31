import { termLabel } from './termLabels';
import React, { useEffect, useState, useRef } from 'react';
import { GroupedLocation, MapFilters, PermitRecord } from '../types';
import { PERMIT_YEARS, CURRENT_YEAR, MIN_SEARCH_RADIUS_M, MAX_SEARCH_RADIUS_M } from '../constants';
import { BellActiveIcon, BellInactiveIcon, ChevronDownIcon, FunnelIcon } from './Icons';
import { locale, t } from '../language';

interface ResultListProps {
    locations: GroupedLocation[];
    onSelect: (id: string) => void;
    selectedLocationId?: string;
    isLoading?: boolean;
    missingYears: number[];
    onRetry: () => void;
    isMobileCollapsed?: boolean;
    onToggleMobileCollapse?: () => void;
    hasActiveAlert?: boolean;
    onAlertClick?: () => void;
    searchedAddress?: string;
    filters?: MapFilters;
    onFiltersChange?: (filters: MapFilters) => void;
    searchRadius?: number;
    onRadiusChange?: (radius: number) => void;
    onRadiusSearch?: (radius: number) => void;
}

const ResultList: React.FC<ResultListProps> = ({
    locations,
    onSelect,
    selectedLocationId,
    isLoading = false,
    missingYears,
    onRetry,
    isMobileCollapsed = false,
    onToggleMobileCollapse,
    hasActiveAlert = false,
    onAlertClick,
    searchedAddress,
    filters,
    onFiltersChange,
    searchRadius,
    onRadiusChange,
    onRadiusSearch,
}) => {
    const [isRinging, setIsRinging] = useState(false);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const prevActiveRef = useRef(hasActiveAlert);
    const filterButton = useRef<HTMLButtonElement>(null);
    const filterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!prevActiveRef.current && hasActiveAlert) {
            setIsRinging(true);
            const timer = setTimeout(() => setIsRinging(false), 800);
            return () => clearTimeout(timer);
        }
        prevActiveRef.current = hasActiveAlert;
    }, [hasActiveAlert]);

    useEffect(() => {
        if (selectedLocationId) {
            document.getElementById(`loc-${selectedLocationId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [selectedLocationId]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
                setIsFilterOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (isLoading && locations.length === 0) return (
        <div className="h-full bg-white flex gap-3 items-center justify-center text-sm">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-slate-200 border-t-red-700"></div>
            <div role="status" className="text-slate-700">{t('Resultaten laden…', 'Loading results…')}</div>
        </div>
    );

    const sortedLocations = [...locations].sort((a, b) => {
        if (searchedAddress) {
            if (a.address === searchedAddress) return -1;
            if (b.address === searchedAddress) return 1;
        }
        return a.address.localeCompare(b.address);
    });

    const isFiltered = filters && (filters.validOnly || !filters.showCurrentYear || !filters.showEarlierYears || filters.showYears.length < PERMIT_YEARS.length);

    const unavailable = missingYears.length === PERMIT_YEARS.length;
    return (
        <div className="h-full bg-white flex flex-col">
            <div
                className="flex-none bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between"
                onClick={() => { if (!window.matchMedia('(min-width: 768px)').matches) onToggleMobileCollapse?.(); }}
            >
                <h2 className="font-semibold tabular-nums" aria-live="polite">
                    {unavailable || (missingYears.length && !locations.length)
                        ? t('Resultaten', 'Results')
                        : `${locations.length.toLocaleString(locale)} ${locations.length === 1 ? t('adres', 'address') : t('adressen', 'addresses')}`}
                </h2>
                <div className="flex items-center gap-1">
                    {filters && onFiltersChange && (
                        <div
                            ref={filterRef}
                            className="relative"
                            onClick={e => e.stopPropagation()}
                            onKeyDown={e => {
                                if (e.key === 'Escape') {
                                    setIsFilterOpen(false);
                                    filterButton.current?.focus();
                                }
                            }}
                            onBlur={e => {
                                if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsFilterOpen(false);
                            }}
                        >
                            <button
                                ref={filterButton}
                                aria-expanded={isFilterOpen}
                                onClick={() => setIsFilterOpen(prev => !prev)}
                                className={`flex items-center justify-center gap-1 h-10 px-2 rounded-lg text-sm font-medium hover:bg-slate-100 ${isFiltered ? 'text-red-800 bg-red-50' : 'text-slate-700'}`}
                                title={t('Filter', 'Filter')}
                            >
                                <FunnelIcon className="w-5 h-5" />
                                {t('Filters', 'Filters')}
                            </button>

                            {isFilterOpen && (
                                <div className="absolute -right-11 bottom-full mb-3 w-64 max-w-[calc(100vw-2rem)] max-h-[calc(55dvh-4rem)] overflow-y-auto overscroll-contain bg-white border border-slate-300 rounded-xl z-[3500] md:right-0 md:bottom-auto md:top-full md:mt-1 md:max-h-[calc(100dvh-8rem)]">
                                    <div className="px-4 py-3">
                                        <p className="text-sm font-semibold mb-1">{t('Kaart en lijst', 'Map and list')}</p>
                                        <label className="flex items-center gap-2 min-h-9 cursor-pointer text-sm">
                                            <input
                                                type="checkbox"
                                                checked={filters.validOnly}
                                                onChange={e => onFiltersChange({ ...filters, validOnly: e.target.checked })}
                                                className="w-4 h-4 shrink-0 accent-red-600 cursor-pointer"
                                            />
                                            {t('Alleen geldige vergunningen', 'Valid permits only')}
                                        </label>
                                        <label className="flex items-center gap-2 min-h-9 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.showCurrentYear}
                                                onChange={e => onFiltersChange({ ...filters, showCurrentYear: e.target.checked })}
                                                className="w-4 h-4 accent-red-600 cursor-pointer"
                                            />
                                            <span className="flex items-center gap-2 text-sm">
                                                {t(`Uit ${CURRENT_YEAR}`, `From ${CURRENT_YEAR}`)}
                                            </span>
                                        </label>
                                        <label className="flex items-center gap-2 min-h-9 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.showEarlierYears}
                                                onChange={e => onFiltersChange({ ...filters, showEarlierYears: e.target.checked })}
                                                className="w-4 h-4 accent-red-600 cursor-pointer"
                                            />
                                            <span className="flex items-center gap-2 text-sm">
                                                {t('Eerdere jaren', 'Earlier years')}
                                            </span>
                                        </label>
                                    </div>
                                    <div className="px-4 py-3 border-t border-slate-200">
                                        <div className="grid grid-cols-3 gap-x-2">
                                            <p className="col-span-3 text-sm font-semibold mb-1">{t('Publicatiejaar', 'Publication year')}</p>
                                            {PERMIT_YEARS.map(year => (
                                                <label key={year} className="flex items-center gap-2 min-h-9 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={filters.showYears.includes(year)}
                                                        onChange={e => {
                                                            const next = e.target.checked
                                                                ? [...filters.showYears, year]
                                                                : filters.showYears.filter(y => y !== year);
                                                            onFiltersChange({ ...filters, showYears: next });
                                                        }}
                                                        className="w-4 h-4 accent-red-600 cursor-pointer"
                                                    />
                                                    <span className="text-sm">{year}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                    {searchRadius !== undefined && onRadiusChange && onRadiusSearch && (
                                        <div className="px-4 py-3 border-t border-slate-200">
                                            <div className="flex items-center justify-between mb-2">
                                                <label htmlFor="search-radius" className="text-sm font-semibold">{t('Zoekstraal', 'Search radius')}</label>
                                                <span className="text-sm font-bold text-slate-800">
                                                    {searchRadius >= 1000 ? `${searchRadius / 1000} km` : `${searchRadius} m`}
                                                </span>
                                            </div>
                                            <input
                                                id="search-radius"
                                                type="range"
                                                min={MIN_SEARCH_RADIUS_M}
                                                max={MAX_SEARCH_RADIUS_M}
                                                step={50}
                                                value={searchRadius}
                                                onChange={e => onRadiusChange(Number(e.target.value))}
                                                onMouseUp={e => onRadiusSearch(Number((e.target as HTMLInputElement).value))}
                                                onTouchEnd={e => onRadiusSearch(Number((e.currentTarget as HTMLInputElement).value))}
                                                className="w-full accent-red-600 cursor-pointer"
                                            />
                                            <div className="flex justify-between text-xs text-slate-600 mt-1">
                                                <span>50 m</span>
                                                <span>10 km</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                    {onAlertClick && (
                        <button
                            onClick={e => { e.stopPropagation(); onAlertClick(); }}
                            className={`p-2 rounded-full ${hasActiveAlert ? 'bg-slate-200 shadow-inner' : 'hover:bg-slate-50'}`}
                        >
                            <div className={isRinging ? 'animate-icon-pop' : ''}>
                                {hasActiveAlert
                                    ? <BellActiveIcon className="w-5 h-5 text-slate-800" />
                                    : <BellInactiveIcon className="w-5 h-5 text-slate-500" />
                                }
                            </div>
                        </button>
                    )}
                    {onToggleMobileCollapse && (
                        <button type="button" aria-label={t('Resultatenlijst tonen of verbergen', 'Show or hide results list')} aria-expanded={!isMobileCollapsed} className="md:hidden p-2.5">
                            <ChevronDownIcon className={`w-5 h-5 transition-transform ${isMobileCollapsed ? 'rotate-180' : ''}`} />
                        </button>
                    )}
                </div>
            </div>

            <div className={`min-h-0 flex-1 overflow-y-auto ${isMobileCollapsed ? 'hidden md:block' : ''}`}>
                {!unavailable && (
                    <p className="px-4 py-3 text-xs leading-5 text-slate-700 border-b border-slate-200">
                        {t('We schatten de geldigheid op basis van het laatste zichtbare publicatiejaar. Intrekkingen zijn niet meegenomen. Klik op een jaar voor de publicatie.',
                            'We estimate validity from the latest visible notice year. Revocations are not tracked. Select a year to read the notice.')}
                    </p>
                )}
                {isLoading && <p role="status" className="p-4 text-sm">{t('Meer jaren laden…', 'Loading more years…')}</p>}
                {missingYears.length > 0 && (
                    <div className="p-4 text-sm text-slate-700" role="status">
                        <p>{unavailable
                            ? t('Gegevens van Overheid.nl zijn tijdelijk niet beschikbaar.', 'Overheid.nl data is temporarily unavailable.')
                            : t(`Gegevens ontbreken voor ${missingYears.join(', ')}.`, `Missing data for ${missingYears.join(', ')}.`)}</p>
                        <button onClick={onRetry} className="mt-2 font-semibold underline underline-offset-4">{t('Opnieuw proberen', 'Try again')}</button>
                    </div>
                )}
                {!isLoading && !missingYears.length && locations.length === 0 && (
                    <p className="px-4 py-5 text-sm text-slate-700">
                        {isFiltered
                            ? t('Geen adressen voor deze filters. Pas de filters aan of vergroot de zoekstraal.', 'No addresses match these filters. Change the filters or increase the search radius.')
                            : t('Geen adressen gevonden. Vergroot de zoekstraal of zoek in een ander gebied.', 'No addresses found. Increase the radius or search another area.')}
                    </p>
                )}
                <ul className="divide-y divide-slate-200">
                    {sortedLocations.map(loc => {
                        const permitsByYear = new Map<string, PermitRecord>(
                            loc.permits.map(p => [p.date.substring(0, 4), p])
                        );
                        const isSearched = searchedAddress && loc.address === searchedAddress;
                        const isSelected = selectedLocationId === loc.address;

                        return (
                            <li
                                key={loc.address}
                                id={`loc-${loc.address}`}
                                className={`relative px-4 pt-3 pb-2 ${isSelected ? 'bg-slate-100' : 'hover:bg-red-50'}`}
                            >
                                <h3>
                                    <button
                                        type="button"
                                        onClick={() => onSelect(loc.address)}
                                        aria-current={isSelected || undefined}
                                        className="flex w-full items-start gap-2 text-left font-semibold leading-5 cursor-pointer after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
                                    >
                                        <span className="flex-1 min-w-0 break-words">{loc.address}</span>
                                        {(isSelected || isSearched) && (
                                            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-slate-900">
                                                <path fillRule="evenodd" d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Zm0-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                            </svg>
                                        )}
                                    </button>
                                </h3>
                                <p className={`mt-1 text-xs ${loc.term.status === 'active' ? 'text-red-800 font-semibold' : 'text-slate-700'}`}>
                                    {termLabel(loc.term)}
                                </p>
                                <div className="flex flex-wrap gap-x-1 text-sm tabular-nums">
                                    {PERMIT_YEARS.map(year => {
                                        const permit = permitsByYear.get(String(year));
                                        if (!permit) return null;
                                        return (
                                            <a
                                                key={year}
                                                href={permit.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={t(`Publicatie ${year} voor ${loc.address}`, `Publication for ${loc.address} in ${year}`)}
                                                className={`relative inline-flex items-center min-h-8 min-w-9 underline underline-offset-4 decoration-1 hover:decoration-2 focus-visible:outline-2 ${year === CURRENT_YEAR ? 'text-red-800 font-semibold' : 'text-slate-700'}`}
                                            >
                                                {year}
                                            </a>
                                        );
                                    })}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default ResultList;
