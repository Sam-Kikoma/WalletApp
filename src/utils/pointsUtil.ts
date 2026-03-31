export type Season = "spring" | "summer" | "autumn" | "winter";

export function getSeason(date: Date): Season {
	const month = date.getMonth() + 1;
	const day = date.getDate();

	if ((month === 3 && day >= 20) || month === 4 || month === 5 || (month === 6 && day < 21)) return "spring";
	if ((month === 6 && day >= 21) || month === 7 || month === 8 || (month === 9 && day < 23)) return "summer";
	if ((month === 9 && day >= 23) || month === 10 || month === 11 || (month === 12 && day < 21)) return "autumn";
	return "winter";
}

export function getDayOfSeason(date: Date): number {
	const year = date.getFullYear();
	const season = getSeason(date);

	const seasonStarts: Record<Season, Date> = {
		spring: new Date(year, 2, 20),
		summer: new Date(year, 5, 21),
		autumn: new Date(year, 8, 23),
		winter: new Date(year, 11, 21),
	};

	const start = seasonStarts[season];
	const diff = Math.floor((date.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
	return diff + 1;
}

export function calculateDailyPoints(date: Date, getPointsForDate: (d: Date) => number): number {
	const dayOfSeason = getDayOfSeason(date);

	if (dayOfSeason === 1) return 2;
	if (dayOfSeason === 2) return 3;

	const yesterday = new Date(date);
	yesterday.setDate(yesterday.getDate() - 1);

	const twoDaysAgo = new Date(date);
	twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

	const points = getPointsForDate(twoDaysAgo) * 1.0 + getPointsForDate(yesterday) * 0.6;

	return Math.round(points);
}

export function formatPoints(points: number): string {
	if (points >= 1000) return `${Math.round(points / 1000)}K`;
	return points.toString();
}
