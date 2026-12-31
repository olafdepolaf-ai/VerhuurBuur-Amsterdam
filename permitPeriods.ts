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
