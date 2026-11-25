import type { Streak } from "../models/progress";
import { addDays } from "../utils/date";

export const EMPTY_STREAK: Streak = { count: 0, lastDay: "" };

// Posodobi niz dni po opravljenem koraku ali ponavljanju
export function updateStreak(
	streak: Streak | undefined,
	today: string,
): Streak {
	const current = streak ?? EMPTY_STREAK;
	if (current.lastDay === today) return current;
	if (current.lastDay && addDays(current.lastDay, 1) === today) {
		return { count: current.count + 1, lastDay: today };
	}
	return { count: 1, lastDay: today };
}

// Niz, kot ga vidi uporabnik danes: če je zadnji dan starejši od včeraj, je 0
export function getVisibleStreak(
	streak: Streak | undefined,
	today: string,
): number {
	if (!streak?.lastDay) return 0;
	if (streak.lastDay === today || addDays(streak.lastDay, 1) === today) {
		return streak.count;
	}
	return 0;
}
