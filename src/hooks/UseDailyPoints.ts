import { useMemo } from "react";
import { calculateDailyPoints, formatPoints, getDayOfSeason } from "../utils/pointsUtil";

export function useDailyPoints(date: Date = new Date()) {
	const points = useMemo(() => {
		const cache = new Map<string, number>();

		function getPointsForDate(d: Date): number {
			const key = d.toDateString();
			if (cache.has(key)) return cache.get(key)!;

			const result = calculateDailyPoints(d, getPointsForDate);
			cache.set(key, result);
			return result;
		}

		return getPointsForDate(date);
	}, [date.toDateString()]);

	return {
		points,
		formatted: formatPoints(points),
		dayOfSeason: getDayOfSeason(date),
	};
}
