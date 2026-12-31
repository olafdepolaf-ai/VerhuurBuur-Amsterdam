import test from 'node:test';
import assert from 'node:assert/strict';
import { amsterdamMonth, publicationPeriod } from '../permitPeriods.ts';
import { tablePeriods, periodMarker } from '../components/statisticsPeriods.ts';
import { monthsToRefresh, mergeMonths, trendData } from '../data/trendData.ts';

test('Amsterdam calendar boundaries, including visitors outside the Netherlands', () => {
    assert.deepEqual(amsterdamMonth(new Date('2026-12-31T22:59Z')), { year: 2026, month: 12 });
    assert.deepEqual(amsterdamMonth(new Date('2026-12-31T23:00Z')), { year: 2027, month: 1 });
    assert.equal(publicationPeriod(20261231), 'earlier');
    for (const date of [20270101, 20280701, 20281231]) {
        assert.equal(publicationPeriod(date), '2027–2028');
    }
    assert.equal(publicationPeriod(20290101), 'later');
});

test('labels follow the snapshot and both boundaries, including leap day', () => {
    const years = [2025, 2026, 2027, 2028, 2029];
    const periods = (date, rolling) => tablePeriods(years, date, rolling).map(periodMarker);
    assert.deepEqual(periods('2026-12-15', true), ['', '']);
    assert.deepEqual(periods('2027-01-01', false), ['', '']);
    assert.deepEqual(periods('2028-02-29', true), ['2027–2028', 'mixed', '', '']);
    assert.deepEqual(periods('2029-01-01', false), ['2027–2028', '2027–2028', '', '']);
    assert.equal(periods('2029-01-01', true)[0], 'mixed');
});

test('a failed month keeps its slot, a zero is real, and the last stored month appears once', () => {
    const updates = monthsToRefresh({ year: 2027, month: 1 }).map(d => ({ ...d, count: null }));
    updates.at(-1).count = 0;
    const merged = mergeMonths(updates);
    assert.deepEqual(merged.slice(0, trendData.length), trendData);
    assert.deepEqual(merged.at(-2), { year: 2026, month: 12, count: null });
    assert.deepEqual(merged.at(-1), { year: 2027, month: 1, count: 0 });
    assert.equal(merged.length, 73);
});
