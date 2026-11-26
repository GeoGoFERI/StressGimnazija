import { describe, expect, it } from "vitest";
import type { MissionStep, StepId } from "../../models/mission";
import { getPhraseForm } from "../../models/phrase";
import type { Band, Strand } from "../../models/strand";
import type { ChoiceQuestion, TaskType, WritingGenre } from "../../models/task";
import { recordings, recordingsById } from "../listening";
import { missions } from "./index";

// Specifikacija misij iz načrta (razdelek 6.2)
const SPEC: Record<
	string,
	{
		order: number;
		band: Band;
		vaja: "useOfEnglish" | "register" | "linkers";
		genre: WritingGenre;
		words: [number, number];
		recordingId?: string;
	}
> = {
	"free-time": {
		order: 1,
		band: "B1",
		vaja: "useOfEnglish",
		genre: "informalEmail",
		words: [120, 150],
	},
	friends: {
		order: 2,
		band: "B1",
		vaja: "register",
		genre: "informalEmail",
		words: [120, 150],
	},
	health: {
		order: 3,
		band: "B1",
		vaja: "linkers",
		genre: "article",
		words: [150, 180],
		recordingId: "health-radio",
	},
	youth: {
		order: 4,
		band: "B1",
		vaja: "useOfEnglish",
		genre: "opinionEssay",
		words: [150, 180],
	},
	society: {
		order: 5,
		band: "B2",
		vaja: "register",
		genre: "formalEmail",
		words: [150, 180],
	},
	nature: {
		order: 6,
		band: "B2",
		vaja: "linkers",
		genre: "opinionEssay",
		words: [180, 220],
		recordingId: "city-debate",
	},
	"then-now": {
		order: 7,
		band: "B2",
		vaja: "useOfEnglish",
		genre: "article",
		words: [180, 220],
	},
	media: {
		order: 8,
		band: "B2",
		vaja: "useOfEnglish",
		genre: "opinionEssay",
		words: [180, 220],
		recordingId: "media-podcast",
	},
	"school-work": {
		order: 9,
		band: "B2",
		vaja: "register",
		genre: "formalEmail",
		words: [150, 180],
		recordingId: "gap-year",
	},
	culture: {
		order: 10,
		band: "C1",
		vaja: "linkers",
		genre: "review",
		words: [220, 260],
	},
	science: {
		order: 11,
		band: "C1",
		vaja: "useOfEnglish",
		genre: "opinionEssay",
		words: [240, 280],
	},
	global: {
		order: 12,
		band: "C1",
		vaja: "register",
		genre: "report",
		words: [220, 260],
		recordingId: "year-abroad",
	},
	heritage: {
		order: 13,
		band: "C1",
		vaja: "linkers",
		genre: "article",
		words: [240, 280],
	},
};

const READING_WORDS: Record<Band, [number, number]> = {
	B1: [180, 260],
	B2: [250, 380],
	C1: [330, 480],
};

const STEP_TYPES: Record<
	StepId,
	{ type: TaskType | "vaja"; strand: Strand | "vaja" }
> = {
	beri: { type: "reading", strand: "sprejemanje" },
	poslusaj: { type: "listening", strand: "sprejemanje" },
	fraze: { type: "phrases", strand: "jezik" },
	vaja: { type: "vaja", strand: "vaja" },
	posreduj: { type: "mediation", strand: "posredovanje" },
	pisi: { type: "writing", strand: "tvorjenje" },
};

const TFNG = ["True", "False", "Not given"];

function countWords(text: string): number {
	return text
		.replace(/\*\*/g, "")
		.split(/\s+/)
		.filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

function checkQuestions(questions: ChoiceQuestion[], where: string) {
	for (const q of questions) {
		expect(
			q.options.length,
			`${where} ${q.id} options`,
		).toBeGreaterThanOrEqual(2);
		expect(
			q.options.length,
			`${where} ${q.id} options`,
		).toBeLessThanOrEqual(4);
		expect(
			Number.isInteger(q.answer) &&
				q.answer >= 0 &&
				q.answer < q.options.length,
			`${where} ${q.id} answer`,
		).toBe(true);
		expect(
			new Set(q.options).size,
			`${where} ${q.id} duplicate options`,
		).toBe(q.options.length);
	}
}

function itemIds(step: MissionStep): string[] {
	const task = step.task;
	switch (task.type) {
		case "reading":
		case "listening":
		case "mediation":
			return task.questions.map((q) => q.id);
		case "useOfEnglish":
		case "register":
		case "linkers":
			return task.items.map((i) => i.id);
		default:
			return [];
	}
}

describe("missions", () => {
	it("so vse iz specifikacije in imajo pravi vrstni red", () => {
		for (const mission of missions) {
			const spec = SPEC[mission.id];
			expect(spec, `unknown mission ${mission.id}`).toBeDefined();
			expect(mission.order).toBe(spec.order);
			expect(mission.band).toBe(spec.band);
		}
	});

	it("imajo unikatne id-je (misije, fraze, koraki, naloge, postavke)", () => {
		const seen = new Set<string>();
		const add = (id: string, kind: string) => {
			expect(seen.has(`${kind}:${id}`), `duplicate ${kind} ${id}`).toBe(
				false,
			);
			seen.add(`${kind}:${id}`);
		};
		for (const mission of missions) {
			add(mission.id, "mission");
			for (const phrase of mission.phrases) add(phrase.id, "phrase");
			const stepIds = new Set(mission.steps.map((s) => s.id));
			expect(stepIds.size).toBe(mission.steps.length);
			for (const step of mission.steps) {
				add(step.task.id, "task");
				for (const id of itemIds(step)) add(id, "item");
			}
		}
	});

	for (const mission of missions) {
		describe(mission.id, () => {
			const spec = SPEC[mission.id];
			const phraseIds = new Set(mission.phrases.map((p) => p.id));

			it("ima 8–10 veljavnih fraz", () => {
				expect(mission.phrases.length).toBeGreaterThanOrEqual(8);
				expect(mission.phrases.length).toBeLessThanOrEqual(10);
				for (const phrase of mission.phrases) {
					expect(phrase.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
					expect(
						phrase.definition.length,
						phrase.id,
					).toBeLessThanOrEqual(90);
					expect(phrase.sl.trim(), phrase.id).not.toBe("");
					expect(
						phrase.example
							.toLowerCase()
							.includes(getPhraseForm(phrase).toLowerCase()),
						`example of ${phrase.id} must contain "${getPhraseForm(phrase)}"`,
					).toBe(true);
					if (phrase.kind === "word-family") {
						expect(phrase.family?.length, phrase.id).toBe(4);
					}
				}
				expect(
					mission.phrases.some((p) => p.kind === "phrasal-verb"),
				).toBe(true);
				expect(
					mission.phrases.some((p) => p.kind === "word-family"),
				).toBe(true);
			});

			it("ima korake v pravem vrstnem redu", () => {
				const expected: StepId[] = spec.recordingId
					? ["beri", "poslusaj", "fraze", "vaja", "posreduj", "pisi"]
					: ["beri", "fraze", "vaja", "posreduj", "pisi"];
				expect(mission.steps.map((s) => s.id)).toEqual(expected);
				for (const step of mission.steps) {
					const rule = STEP_TYPES[step.id];
					if (rule.type === "vaja") {
						expect(step.task.type).toBe(spec.vaja);
						expect(step.strand).toBe(
							spec.vaja === "register" ? "interakcija" : "jezik",
						);
					} else {
						expect(step.task.type, step.id).toBe(rule.type);
						expect(step.strand, step.id).toBe(rule.strand);
					}
					expect(Boolean(step.optional), step.id).toBe(
						step.id === "pisi",
					);
					expect(step.minutes).toBeGreaterThan(0);
				}
			});

			it("ima veljavne naloge", () => {
				for (const step of mission.steps) {
					const task = step.task;
					switch (task.type) {
						case "reading": {
							const [min, max] = READING_WORDS[mission.band];
							const words = countWords(task.text);
							expect(
								words,
								`reading words`,
							).toBeGreaterThanOrEqual(min);
							expect(words, `reading words`).toBeLessThanOrEqual(
								max,
							);
							const highlights =
								task.text.match(/\*\*[^*]+\*\*/g) ?? [];
							expect(
								highlights.length,
								"highlighted phrases",
							).toBeGreaterThanOrEqual(4);
							expect(
								highlights.length,
								"highlighted phrases",
							).toBeLessThanOrEqual(6);
							expect(task.questions).toHaveLength(6);
							const tfng = task.questions.filter(
								(q) => q.options.join("|") === TFNG.join("|"),
							);
							expect(tfng, "4 T/F/NG").toHaveLength(4);
							checkQuestions(task.questions, task.id);
							break;
						}
						case "listening":
							expect(
								recordingsById.has(task.recordingId),
								task.recordingId,
							).toBe(true);
							expect(task.recordingId).toBe(spec.recordingId);
							expect(task.questions).toHaveLength(6);
							checkQuestions(task.questions, task.id);
							break;
						case "phrases":
							expect([...task.phraseIds].sort()).toEqual(
								[...phraseIds].sort(),
							);
							break;
						case "useOfEnglish":
							expect(task.items).toHaveLength(8);
							for (const item of task.items) {
								expect(
									item.sentence.split("___").length - 1,
									item.id,
								).toBe(1);
								if (item.kind === "mcCloze") {
									checkQuestions(
										[
											{
												id: item.id,
												prompt: "",
												options: item.options,
												answer: item.answer,
											},
										],
										task.id,
									);
								} else {
									expect(
										item.accepted.length,
										item.id,
									).toBeGreaterThan(0);
									expect(
										item.accepted.every(
											(a) => a.trim() !== "",
										),
										item.id,
									).toBe(true);
								}
								if (item.kind === "wordFormation")
									expect(item.base.trim()).not.toBe("");
								if (item.phraseId)
									expect(
										phraseIds.has(item.phraseId),
										item.id,
									).toBe(true);
							}
							break;
						case "register":
							expect(task.items).toHaveLength(8);
							for (const item of task.items) {
								expect(item.options, item.id).toHaveLength(3);
								expect(
									item.answer >= 0 && item.answer < 3,
									item.id,
								).toBe(true);
								expect(item.feedbackSl.trim()).not.toBe("");
								expect(item.recipientSl.trim()).not.toBe("");
							}
							break;
						case "linkers":
							expect(task.items).toHaveLength(8);
							checkQuestions(task.items, task.id);
							break;
						case "mediation": {
							const words = countWords(task.source);
							expect(
								words,
								"mediation words",
							).toBeGreaterThanOrEqual(90);
							expect(
								words,
								"mediation words",
							).toBeLessThanOrEqual(140);
							expect(task.reader.trim()).not.toBe("");
							expect(task.questions).toHaveLength(3);
							checkQuestions(task.questions, task.id);
							break;
						}
						case "writing":
							expect(task.genre).toBe(spec.genre);
							expect([task.minWords, task.maxWords]).toEqual(
								spec.words,
							);
							expect(
								task.usePhraseIds.length,
							).toBeGreaterThanOrEqual(3);
							for (const id of task.usePhraseIds)
								expect(phraseIds.has(id), id).toBe(true);
							break;
					}
				}
			});
		});
	}
});

describe("recordings", () => {
	it("ima vsak posnetek 230–290 besed in veljavne govorce", () => {
		for (const recording of recordings) {
			const text = recording.lines.map((l) => l.text).join(" ");
			const words = countWords(text);
			expect(words, recording.id).toBeGreaterThanOrEqual(230);
			expect(words, recording.id).toBeLessThanOrEqual(290);
			for (const line of recording.lines) {
				expect(
					recording.speakers[line.speaker],
					`${recording.id} ${line.speaker}`,
				).toBeDefined();
			}
		}
	});

	it("skupaj ne presežejo proračuna 9.500 znakov", () => {
		const total = recordings.reduce(
			(sum, r) => sum + r.lines.reduce((s, l) => s + l.text.length, 0),
			0,
		);
		expect(total).toBeLessThanOrEqual(9500);
	});
});
