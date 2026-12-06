import {
	countWords,
	type ChatResult,
	type ChatScenario,
	type Correction,
	type FeedbackRequest,
	type FeedbackResult,
	type AiLevel,
} from "../../src/models/ai.ts";

// Pogoste napake, ki jih zna prepoznati način brez AI
const MOCK_RULES: {
	pattern: RegExp;
	suggestion: (match: string) => string;
	explanationSl: string;
}[] = [
	{
		pattern: /\b(we|they|you) was\b/i,
		suggestion: (match) => match.replace(/was/i, "were"),
		explanationSl: "Za množinske osebke uporabimo »were«, ne »was«.",
	},
	{
		pattern: /\b(he|she|it) (don't|have)\b/i,
		suggestion: (match) =>
			match.replace(/don't/i, "doesn't").replace(/\bhave\b/i, "has"),
		explanationSl: "V 3. osebi ednine: »doesn't« oz. »has«.",
	},
	{
		pattern: /\bvery good\b/i,
		suggestion: () => "highly beneficial",
		explanationSl:
			"»Very good« je splošno; natančnejši izraz dvigne oceno za besedišče.",
	},
	{
		pattern: /\ba lot of\b/i,
		suggestion: () => "a great deal of",
		explanationSl: "V formalnem besedilu se izogibaj »a lot of«.",
	},
	{
		pattern: /\bdont\b|\bcant\b|\bwont\b/i,
		suggestion: (match) => match.replace(/nt$/i, "n't"),
		explanationSl: "Pri skrajšanih oblikah ne pozabi na opuščaj.",
	},
	{
		pattern: /(^|[.!?]\s+)i\b/,
		suggestion: (match) => match.replace(/i$/, "I"),
		explanationSl: "Zaimek »I« vedno pišemo z veliko začetnico.",
	},
	{
		pattern: /\bmore better\b/i,
		suggestion: () => "much better",
		explanationSl: "»Better« je že primernik, zato ne dodamo »more«.",
	},
];

function clamp(value: number) {
	return Math.max(1, Math.min(5, Math.round(value)));
}

// Realističen primer povratne informacije brez klica modela
export function mockFeedback(request: FeedbackRequest): FeedbackResult {
	const words = countWords(request.text);
	const min = request.minWords ?? 120;
	const max = request.maxWords ?? 180;
	const corrections: Correction[] = [];
	for (const rule of MOCK_RULES) {
		const match = request.text.match(rule.pattern);
		if (match) {
			const original = match[0].trimStart();
			corrections.push({
				original,
				suggestion: rule.suggestion(original),
				explanationSl: rule.explanationSl,
			});
		}
	}
	const paragraphs = request.text
		.split(/\n\s*\n/)
		.filter((part) => part.trim()).length;
	const lengthOk = words >= min && words <= max;
	const bands = {
		content: clamp(lengthOk ? 4 : 3),
		organisation: clamp(paragraphs >= 3 ? 4 : 3),
		vocabulary: clamp(
			3 + (words > 150 ? 1 : 0) - (corrections.length > 3 ? 1 : 0),
		),
		accuracy: clamp(4 - Math.min(2, corrections.length)),
	};
	const total =
		bands.content + bands.organisation + bands.vocabulary + bands.accuracy;
	const level: AiLevel = total >= 18 ? "C1" : total >= 14 ? "B2" : "B1";
	return {
		bands,
		level,
		strengthsSl: [
			lengthOk
				? "Dolžina ustreza zahtevam naloge."
				: "Besedilo ima jasen namen.",
			paragraphs >= 3
				? "Besedilo je smiselno razdeljeno na odstavke."
				: "Misli si sledijo v logičnem zaporedju.",
		],
		corrections,
		nextStepSl: lengthOk
			? "Preveri, ali si odgovoril(a) na vse točke naloge, in zamenjaj splošne besede z natančnejšimi frazami iz misije."
			: `Prilagodi dolžino: naloga zahteva ${min}–${max} besed, tvoje besedilo jih ima ${words}.`,
	};
}

// Vnaprej pripravljeni odgovori za klepet brez AI
export function mockChat(
	scenario: ChatScenario,
	studentTurns: number,
	finish: boolean,
): ChatResult {
	const replies = scenario.mockReplies;
	const done = finish || studentTurns >= replies.length;
	const reply =
		finish && studentTurns < replies.length
			? "No problem, thanks for the chat. Bye for now!"
			: (replies[Math.min(studentTurns, replies.length) - 1] ??
				replies[0]);
	if (!done) return { reply, done: false };
	const goalMet = studentTurns >= replies.length;
	return {
		reply,
		done: true,
		goalMet,
		feedbackSl: {
			registerSl:
				scenario.register === "informal"
					? "Ton je sproščen in prijazen, kar ustreza pogovoru s prijateljem."
					: "Pazi, da ostaneš vljuden(-na): vljudne prošnje (Could you …?, I would like to …) so v tem pogovoru nujne.",
			strategiesSl:
				"Dobro je, da odgovarjaš na vprašanja. Poskusi tudi sam(a) postaviti vprašanje ali prositi za pojasnilo (Sorry, could you repeat that?).",
			tipSl: goalMet
				? "Naslednjič na koncu na kratko povzemi dogovor (So, just to confirm …)."
				: "Najprej jasno povej, kaj želiš doseči, nato vprašaj po podrobnostih.",
		},
	};
}
