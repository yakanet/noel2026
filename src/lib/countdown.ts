const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

/** How often an open page recomputes the countdown. */
export const COUNTDOWN_REFRESH_MS = HOUR_MS;

/** Whole days left before the target day starts; 0 on the day itself, negative afterwards. */
export function daysUntil(target: Date, now: Date): number {
	return Math.ceil((target.getTime() - now.getTime()) / DAY_MS);
}

/** The texts of the countdown patch for each phase. */
export type CountdownLabels = {
	remaining: { before: string; after: string };
	tomorrow: { before: string; main: string };
	today: { before: string; main: string };
	over: { before: string };
};

/** What the countdown patch shows: a small line, a big word or number, an optional small line. */
export type CountdownFace = { before: string; main: string; after?: string };

export function countdownFace(target: Date, now: Date, labels: CountdownLabels): CountdownFace {
	const days = daysUntil(target, now);
	if (days > 1) {
		return { before: labels.remaining.before, main: String(days), after: labels.remaining.after };
	}
	if (days === 1) {
		return labels.tomorrow;
	}
	if (days === 0) {
		return labels.today;
	}
	return { before: labels.over.before, main: String(target.getFullYear() + 1) };
}
