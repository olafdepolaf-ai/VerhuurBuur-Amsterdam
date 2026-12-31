import { amsterdamMonth, publicationPeriod, PERIOD_START } from '../permitPeriods';
import { CURRENT_YEAR } from '../constants';
import React, { useState, useEffect } from 'react';
import { trendData, TrendDataPoint, monthLabel, monthsToRefresh, mergeMonths } from '../data/trendData';
import { fetchPermitCountForMonth } from '../services/apiService';
import { locale, t, formatTrendMonth } from '../language';

interface TrendChartProps {
  currentYearRecordCount?: number | null;
}

const TrendChart: React.FC<TrendChartProps> = ({ currentYearRecordCount }) => {
  const [data, setData] = useState<TrendDataPoint[]>(trendData);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all(monthsToRefresh(amsterdamMonth()).map(async ({ year, month }) => ({
      year, month, count: await fetchPermitCountForMonth(year, month)
    }))).then(updates => {
      if (active) setData(mergeMonths(updates));
    });

    return () => { active = false; };
  }, []);

  const displayData = data.slice(6);
  const maxCount = Math.max(1, ...displayData.map(d => d.count ?? 0));
  const last = displayData.length - 1;
  const index = selected ?? last;
  const point = displayData[index];
  const year = CURRENT_YEAR;
  const monthKey = (d: TrendDataPoint) => d.year * 10000 + d.month * 100 + 1;
  const showLegend = monthKey(displayData[last]) >= PERIOD_START;
  const label = formatTrendMonth(monthLabel(point.year, point.month));
  const period = publicationPeriod(monthKey(point));
  const periodText = period === 'earlier' ? t('Vóór 2027', 'Before 2027')
    : period === 'later' ? t('Vanaf 2029', 'From 2029') : '2027–2028';
  const unavailable = t('Geen gegevens', 'No data');
  const count = point.count?.toLocaleString(locale) ?? unavailable;

  const selectAtPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const position = Math.floor((event.clientX - left) / width * displayData.length);
    setSelected(Math.max(0, Math.min(last, position)));
  };

  const handleKey = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown': setSelected(Math.max(0, index - 1)); break;
      case 'ArrowRight':
      case 'ArrowUp': setSelected(Math.min(last, index + 1)); break;
      case 'Home': setSelected(0); break;
      case 'End': setSelected(last); break;
      case 'Escape': setSelected(null); break;
      default: return;
    }
    event.preventDefault();
  };

  return (
    <section className="mt-8 bg-white rounded-xl border border-slate-200 p-4 sm:p-6 text-left tabular-nums">
      <div className="flex items-start justify-between gap-3 mb-6">
        <h3 className="font-semibold text-balance">{t('Publicaties over verleende vergunningen per maand', 'Monthly notices of granted permits')}</h3>
        <div className="text-right shrink-0 min-w-20 min-h-16">
          {selected !== null || currentYearRecordCount != null ? (
            <>
              <span className="block text-2xl font-semibold text-slate-900 leading-none">
                {selected !== null ? count : currentYearRecordCount?.toLocaleString(locale)}
              </span>
              <span className="block text-xs text-slate-600 mt-1">
                {selected !== null ? label : t(`Totaal ${year}`, `${year} total`)}
              </span>
              {selected !== null && showLegend && <span className="block text-xs">{periodText}</span>}
            </>
          ) : null}
        </div>
      </div>

      <div className="relative ml-10 mr-3 h-40 mb-6 text-xs text-slate-600">
        {[maxCount, Math.round(maxCount / 2), 0].map((value, i) => (
          <div key={i} className="absolute w-full border-t border-slate-200" style={{ top: `${i * 50}%` }}>
            <span className="absolute right-full pr-2 -translate-y-1/2">{value.toLocaleString(locale)}</span>
          </div>
        ))}
        <div
          role="slider"
          tabIndex={0}
          aria-label={t('Publicaties per maand', 'Notices per month')}
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={index}
          aria-valuetext={`${label}, ${count}${showLegend ? `, ${periodText}` : ''}`}
          className="relative flex h-full items-end touch-pan-y cursor-crosshair focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
          onKeyDown={handleKey}
          onFocus={() => setSelected(previous => previous ?? last)}
          onBlur={() => setSelected(null)}
          onPointerDown={selectAtPointer}
          onPointerMove={selectAtPointer}
          onPointerLeave={event => {
            if (event.pointerType === 'mouse') setSelected(null);
          }}
        >
          {displayData.map((d, i) => {
            const key = monthKey(d);
            const era = publicationPeriod(key);
            const color = era === 'earlier' ? '#d75c2e' : era === 'later' ? '#64748b' : '#17304d';
            return (
              <div key={key} className="relative flex-1 h-full flex items-end justify-center">
                {key === PERIOD_START && <span className="absolute inset-y-0 left-0 border-l border-dashed border-slate-500" />}
                <div className={`w-[76%] ${selected === i ? 'outline-1 outline-offset-1 outline-[#17304d]' : ''}`}
                  style={{ backgroundColor: color, height: `${(d.count ?? 0) / maxCount * 100}%`,
                    minHeight: d.count ? 2 : 0 }} />
                {d.count === null && <span className="absolute bottom-1">×</span>}
                {d.month === 1 && <span className="absolute top-full mt-2 text-[10px] sm:text-xs">{d.year}</span>}
              </div>
            );
          })}
        </div>
      </div>
      {displayData.some(d => d.count === null) && <p className="mt-8 text-xs">× {unavailable}</p>}
      {showLegend && (
        <div className="mt-8 text-sm text-slate-700">
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold">
            <span><span className="inline-block size-2.5 mr-1 bg-[#d75c2e]" />{t('Vóór 2027', 'Before 2027')}</span>
            <span><span className="inline-block size-2.5 mr-1 bg-[#17304d]" />2027–2028</span>
            {year >= 2029 && <span><span className="inline-block size-2.5 mr-1 bg-[#64748b]" />{t('Vanaf 2029', 'From 2029')}</span>}
          </div>
          <p className="mt-2">{t(
            'Nieuwe vergunningen voor 2027 en 2028 gelden maximaal twee jaar, tot 1 januari 2029. Daardoor kunnen er in 2028 minder verlengingen zijn.',
            'New permits for 2027 and 2028 last up to two years and expire on 1 January 2029. This may lead to fewer renewals in 2028.'
          )}</p>
        </div>
      )}
    </section>
  );
};

export default TrendChart;
