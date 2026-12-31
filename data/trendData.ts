export interface TrendDataPoint {
    year: number;
    month: number;
    count: number | null;
}

const DUTCH_MONTHS = ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'];
export const monthLabel = (year: number, month: number): string => `${DUTCH_MONTHS[month - 1]} ${year}`;

// Monthly totals in calendar order, starting in January 2021.
const counts = [
    0, 0, 0, 0, 0, 0, 39, 175, 829, 274, 385, 89, // 2021
    48, 134, 331, 815, 526, 454, 538, 554, 244, 199, 190, 189, // 2022
    213, 199, 1012, 1130, 418, 410, 397, 498, 219, 337, 189, 171, // 2023
    231, 260, 387, 608, 642, 1473, 599, 298, 246, 258, 204, 154, // 2024
    222, 303, 1676, 1035, 480, 406, 418, 256, 226, 213, 196, 170, // 2025
    195, 229, 1720, 1022, 57, // 2026
];

export const trendData: TrendDataPoint[] = counts.map((count, i) => ({
    year: 2021 + Math.floor(i / 12), month: i % 12 + 1, count
}));

// Recheck the last stored month because it may have been incomplete.
export function monthsToRefresh(today: { year: number; month: number }) {
    const result = [];
    const last = trendData.at(-1)!;
    for (let i = last.year * 12 + last.month - 1; i < today.year * 12 + today.month; i++) {
        result.push({ year: Math.floor(i / 12), month: i % 12 + 1 });
    }
    return result;
}

export function mergeMonths(updates: TrendDataPoint[]) {
    if (!updates.length) return trendData;
    return [...trendData.slice(0, -1), ...updates.map((point, i) =>
        i === 0 && point.count === null ? trendData.at(-1)! : point)];
}
