export interface ChoiceQuestion {
	id: string;
	prompt: string;
	options: string[]; // 2–4 možnosti; "True" | "False" | "Not given" za T/F/NG
	answer: number;
	explanationSl?: string;
}

export type UseOfEnglishItem =
	| {
			id: string;
			kind: "wordFormation";
			sentence: string; // natanko en ___
			base: string;
			accepted: string[];
			phraseId?: string;
	  }
	| {
			id: string;
			kind: "openCloze";
			sentence: string;
			accepted: string[];
			phraseId?: string;
	  }
	| {
			id: string;
			kind: "mcCloze";
			sentence: string;
			options: string[];
			answer: number;
			phraseId?: string;
	  };

export interface RegisterItem {
	id: string;
	informal: string;
	recipientSl: string;
	options: string[]; // 3 preoblikovanja
	answer: number;
	feedbackSl: string;
}

export type WritingGenre =
	| "formalEmail"
	| "informalEmail"
	| "opinionEssay"
	| "article"
	| "report"
	| "review";

export const WRITING_GENRE_LABELS: Record<WritingGenre, string> = {
	formalEmail: "Formalno e-sporočilo",
	informalEmail: "Neformalno e-sporočilo",
	opinionEssay: "Esej o mnenju",
	article: "Članek",
	report: "Poročilo",
	review: "Recenzija",
};

export type Task =
	| {
			type: "reading";
			id: string;
			title: string;
			text: string; // odstavki ločeni z "\n\n", poudarjene fraze med ** **
			questions: ChoiceQuestion[];
	  }
	| {
			type: "listening";
			id: string;
			recordingId: string;
			questions: ChoiceQuestion[];
	  }
	| { type: "phrases"; id: string; phraseIds: string[] }
	| { type: "useOfEnglish"; id: string; items: UseOfEnglishItem[] }
	| { type: "register"; id: string; items: RegisterItem[] }
	| { type: "linkers"; id: string; items: ChoiceQuestion[] }
	| {
			type: "mediation";
			id: string;
			source: string;
			reader: string;
			questions: ChoiceQuestion[];
	  }
	| {
			type: "writing";
			id: string;
			genre: WritingGenre;
			promptSl: string;
			minWords: number;
			maxWords: number;
			usePhraseIds: string[];
	  };

export type TaskType = Task["type"];
