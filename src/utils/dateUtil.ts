import { format, isToday, isYesterday, differenceInDays, startOfDay } from "date-fns";

export function formatTransactionDate(dateStr: string, authorizedUser?: string): string {
	const date = new Date(dateStr);
	const today = startOfDay(new Date());
	const diff = differenceInDays(today, startOfDay(date));

	const prefix = authorizedUser ? `${authorizedUser} – ` : "";

	if (isToday(date)) return `${prefix}Today`;
	if (isYesterday(date)) return `${prefix}Yesterday`;
	if (diff < 7) return `${prefix}${format(date, "EEEE")}`;
	return `${prefix}${format(date, "M/d/yy")}`;
}
