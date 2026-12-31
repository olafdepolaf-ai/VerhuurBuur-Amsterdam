// Amsterdam calendar keys (YYYYMMDD). These classify publication periods only.
export const PERIOD_START = 20270101;
export const PERIOD_END = 20290101;

export function publicationPeriod(start: number, end = start) {
    if (end < PERIOD_START) return 'earlier';
    if (start >= PERIOD_END) return 'later';
    if (start < PERIOD_START || end >= PERIOD_END) return 'mixed';
    return '2027–2028';
}

export function amsterdamMonth(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Amsterdam', year: 'numeric', month: 'numeric'
    }).formatToParts(date);
    return {
        year: Number(parts.find(p => p.type === 'year')!.value),
        month: Number(parts.find(p => p.type === 'month')!.value)
    };
}

export type EstimatedTerm =
    | { status: 'active' | 'expired'; through: string }
    | { status: 'unknown' };

export function amsterdamToday(date = new Date()) {
    return new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(date);
}

// The notice date is a proxy for the grant year. Never infer revocation or actual use.
export function estimateTerm(dates: string[], today: string, missingYears: number[] = []): EstimatedTerm {
    const latest = dates.reduce((a, b) => a > b ? a : b, '');
    const year = Number(latest.slice(0, 4));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(latest) || latest > today || year < 2021 ||
        !Number.isFinite(Date.parse(latest)) || new Date(latest).toISOString().slice(0, 10) !== latest ||
        year >= 2029 || missingYears.some(y => y > year)) {
        return { status: 'unknown' };
    }
    const through = year < 2027 ? `${year + 1}-03-31` : '2028-12-31';
    return { status: today <= through ? 'active' : 'expired', through };
}
