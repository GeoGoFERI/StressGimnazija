const DAY_MS = 24 * 60 * 60 * 1000;

const ljubljanaFormatter = new Intl.DateTimeFormat("en-CA", {
	timeZone: "Europe/Ljubljana",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

// Današnji datum po ljubljanskem času kot "YYYY-MM-DD"
export function getLocalDay(now = new Date()): string {
	const parts = ljubljanaFormatter.formatToParts(now);
	const get = (type: string) =>
		parts.find((part) => part.type === type)!.value;
	return `${get("year")}-${get("month")}-${get("day")}`;
}

function dayToUtc(day: string): number {
	const [year, month, date] = day.split("-").map(Number);
	return Date.UTC(year, month - 1, date);
}

export function addDays(day: string, days: number): string {
	return new Date(dayToUtc(day) + days * DAY_MS).toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
	return Math.round((dayToUtc(to) - dayToUtc(from)) / DAY_MS);
}
