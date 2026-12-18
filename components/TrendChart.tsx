import React, { useState, useEffect } from 'react';
import { trendData, TrendDataPoint, monthLabel, lastStoredTrendMonth } from '../data/trendData';
import { fetchPermitCountForMonth } from '../services/apiService';
import { locale, t, formatTrendMonth } from '../language';

interface TrendChartProps {
  currentYearRecordCount?: number | null;
}

const TrendChart: React.FC<TrendChartProps> = ({ currentYearRecordCount }) => {
  const [data, setData] = useState<TrendDataPoint[]>(trendData);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const today = new Date();
    const months: { year: number; month: number }[] = [];
    for (const date = new Date(lastStoredTrendMonth.year, lastStoredTrendMonth.month - 1, 1);
      date <= today;
      date.setMonth(date.getMonth() + 1)) {
      months.push({ year: date.getFullYear(), month: date.getMonth() + 1 });
    }

    let active = true;
    Promise.all(months.map(async ({ year, month }) => ({
      m: monthLabel(year, month),
      c: await fetchPermitCountForMonth(year, month)
    }))).then(updates => {
      if (!active) return;
      setData(prev => {
        const counts = new Map(updates.filter((d): d is TrendDataPoint => d.c !== null).map(d => [d.m, d.c]));
        const existing = new Set(prev.map(d => d.m));
        return [
          ...prev.map(d => counts.has(d.m) ? { ...d, c: counts.get(d.m)! } : d),
          ...updates.filter((d): d is TrendDataPoint => d.c !== null && !existing.has(d.m))
        ];
      });
    });

    return () => { active = false; };
  }, []);

  const displayData = data.slice(6);
  const maxCount = Math.max(...displayData.map(d => d.c));
  const last = displayData.length - 1;
  const index = selected ?? last;
  const point = displayData[index];
  const year = new Date().getFullYear();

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
        <h3 className="font-semibold text-balance">{t('Verleende vergunningen per maand', 'Permits granted per month')}</h3>
        <div className="text-right shrink-0 min-w-20 min-h-12">
          {selected !== null || currentYearRecordCount != null ? (
            <>
              <span className="block text-2xl font-semibold text-slate-900 leading-none">
                {(selected !== null ? point.c : currentYearRecordCount)?.toLocaleString(locale)}
              </span>
              <span className="block text-xs text-slate-600 mt-1">
                {selected !== null ? formatTrendMonth(point.m) : t(`Totaal ${year}`, `${year} total`)}
              </span>
            </>
          ) : null}
        </div>
      </div>

      <div className="relative ml-10 h-40 mb-6 text-xs text-slate-600">
        {[maxCount, Math.round(maxCount / 2), 0].map((value, i) => (
          <div key={i} className="absolute w-full border-t border-slate-200" style={{ top: `${i * 50}%` }}>
            <span className="absolute right-full pr-2 -translate-y-1/2">{value.toLocaleString(locale)}</span>
          </div>
        ))}
        <div
          role="slider"
          tabIndex={0}
          aria-label={t('Vergunningen per maand', 'Permits per month')}
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={index}
          aria-valuetext={`${formatTrendMonth(point.m)}, ${point.c.toLocaleString(locale)}`}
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
          {displayData.map(({ m, c }, i) => (
            <div key={m} className="relative flex-1 h-full flex items-end justify-center">
              <div
                className={`w-[76%] ${selected === i ? 'bg-slate-900' : 'bg-red-600'}`}
                style={{ height: `${c / maxCount * 100}%`, minHeight: c > 0 ? 2 : 0 }}
              />
              {m.startsWith('Jan') && (
                <span className="absolute top-full mt-2">{m.split(' ')[1]}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendChart;
