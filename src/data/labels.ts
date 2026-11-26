import type { MissionStep } from "../models/mission";
import type { PhraseKind } from "../models/phrase";
import { STRAND_LABELS } from "../models/strand";
import { WRITING_GENRE_LABELS } from "../models/task";

export const PHRASE_KIND_LABELS: Record<PhraseKind, string> = {
	collocation: "Kolokacija",
	"phrasal-verb": "Frazni glagol",
	idiom: "Idiom",
	"word-family": "Besedna družina",
	"register-pair": "Registrski par",
};

export const BAND_LABELS = {
	B1: "Utrjevanje",
	B2: "Nadgradnja",
	C1: "Matura in naprej",
} as const;

// Kratek opis koraka za sledilnik misije, npr. "Članek · Sprejemanje"
export function describeStep(step: MissionStep): string {
	const task = step.task;
	let what: string;
	switch (task.type) {
		case "reading":
			what = "Članek";
			break;
		case "listening":
			what = "Posnetek";
			break;
		case "phrases":
			what = `${task.phraseIds.length} fraz`;
			break;
		case "useOfEnglish":
			what = "Raba jezika";
			break;
		case "register":
			what = "Register";
			break;
		case "linkers":
			what = "Vezniki";
			break;
		case "mediation":
			what = `Za: ${task.reader}`;
			break;
		case "writing":
			what = `${WRITING_GENRE_LABELS[task.genre]}, ${task.minWords}–${task.maxWords} besed`;
			break;
	}
	return `${what} · ${STRAND_LABELS[step.strand]}`;
}

export const TASK_TITLES: Record<MissionStep["task"]["type"], string> = {
	reading: "Bralno razumevanje",
	listening: "Slušno razumevanje",
	phrases: "Fraze",
	useOfEnglish: "Raba jezika",
	register: "Register",
	linkers: "Vezniki",
	mediation: "Posredovanje",
	writing: "Pisanje",
};
