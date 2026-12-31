import { locale, t } from '../language';
import type { EstimatedTerm } from '../permitPeriods';

export const termColors = { active: '#d75c2e', expired: '#5f6f7f', unknown: '#fffcf7' };

const dateFormats = new Map<string, Intl.DateTimeFormat>();
export function termLabel(term: EstimatedTerm) {
    if (term.status === 'unknown') return t('Geldigheid onbekend', 'Validity unknown');
    if (!dateFormats.has(locale)) {
        dateFormats.set(locale, new Intl.DateTimeFormat(locale, {
            day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
        }));
    }
    const date = dateFormats.get(locale)!.format(new Date(term.through));
    return term.status === 'active'
        ? t(`Vermoedelijk geldig t/m ${date}`, `Likely valid through ${date}`)
        : t(`Vermoedelijk verlopen na ${date}`, `Likely expired after ${date}`);
}
