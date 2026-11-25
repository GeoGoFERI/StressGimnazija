import { getPhraseForm, type Phrase } from "../models/phrase";
import type { ReviewEntry } from "../models/progress";
import { isAcceptedAnswer } from "../utils/answers";
import { addDays } from "../utils/date";

export const MASTERED_BOX = 4;
export const REVIEW_SESSION_SIZE = 12;

// Razmik do naslednjega ponavljanja v dneh glede na škatlo
const INTERVAL_DAYS = [0, 1, 3, 7];

export function scheduleAnswer(
	entry: ReviewEntry | undefined,
	correct: boolean,
	today: string,
): ReviewEntry {
	const current = entry ?? { box: 0, due: today, lapses: 0 };
	if (!correct) {
		return { box: 0, due: today, lapses: current.lapses + 1 };
	}
	const box = Math.min(MASTERED_BOX, current.box + 1);
	const due =
		box === MASTERED_BOX ? today : addDays(today, INTERVAL_DAYS[box]);
	return { box, due, lapses: current.lapses };
}

// Fraza vstopi v ponavljanje (škatla 0, na vrsti danes). Če je že bila
// v ponavljanju, se to šteje kot zdrs.
export function enterReview(
	entry: ReviewEntry | undefined,
	today: string,
): ReviewEntry {
	if (!entry) return { box: 0, due: today, lapses: 0 };
	if (entry.box === 0 && entry.due <= today) return entry;
	return { box: 0, due: today, lapses: entry.lapses + 1 };
}

export function selectDueReview(
	entries: Readonly<Record<string, ReviewEntry>>,
	today: string,
	limit = REVIEW_SESSION_SIZE,
): string[] {
	return Object.entries(entries)
		.filter(([, entry]) => entry.box < MASTERED_BOX && entry.due <= today)
		.sort(
			([idA, a], [idB, b]) =>
				a.due.localeCompare(b.due) || idA.localeCompare(idB),
		)
		.slice(0, limit)
		.map(([id]) => id);
}

export function isPhraseAnswerCorrect(input: string, phrase: Phrase): boolean {
	return isAcceptedAnswer(input, [getPhraseForm(phrase), phrase.en]);
}

// Primer z izpuščeno frazo za vprašanje pri ponavljanju
export function blankExample(phrase: Phrase): string {
	const form = getPhraseForm(phrase);
	const index = phrase.example.toLowerCase().indexOf(form.toLowerCase());
	if (index < 0) return phrase.example;
	return (
		phrase.example.slice(0, index) +
		"_____" +
		phrase.example.slice(index + form.length)
	);
}

export function countBoxes(
	entries: Readonly<Record<string, ReviewEntry>>,
	today: string,
) {
	const counts = { today: 0, in1: 0, in3: 0, in7: 0, mastered: 0 };
	for (const entry of Object.values(entries)) {
		if (entry.box >= MASTERED_BOX) counts.mastered++;
		else if (entry.due <= today) counts.today++;
		else if (entry.box <= 1) counts.in1++;
		else if (entry.box === 2) counts.in3++;
		else counts.in7++;
	}
	return counts;
}
