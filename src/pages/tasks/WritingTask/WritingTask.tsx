import { useId, useState, type ReactNode } from "react";
import Tobi from "../../../components/mascot/Tobi";
import { BackIcon } from "../../../components/task/TaskHeader";
import { phrasesById } from "../../../data/missions";
import {
	countWords,
	type Correction,
	type FeedbackResponse,
} from "../../../models/ai";
import { getPhraseForm, type Phrase } from "../../../models/phrase";
import { WRITING_GENRE_LABELS } from "../../../models/task";
import { AiError, getWritingFeedback } from "../../../services/ai";
import { normalizeAnswer } from "../../../utils/answers";
import { findSpan } from "../../../utils/spans";
import type { TaskProps } from "../types";
import "./WritingTask.css";

const BAND_LABELS: [keyof FeedbackResponse["bands"], string][] = [
	["content", "Vsebina"],
	["organisation", "Zgradba"],
	["vocabulary", "Besedišče"],
	["accuracy", "Jezikovna pravilnost"],
];

const MOCK_NOTICE = "Primer povratne informacije (AI ni nastavljen)";

// Različice fraze, ki štejejo kot uporaba (brez »sth«, »sb« in oklepajev)
function phraseVariants(phrase: Phrase): string[] {
	const base = phrase.en
		.replace(/\(.*?\)/g, " ")
		.replace(/\b(sth|sb|sb's)\b/g, " ")
		.split("→")
		.map((part) => normalizeAnswer(part))
		.filter((part) => part.length > 2);
	return [normalizeAnswer(getPhraseForm(phrase)), ...base];
}

function usesPhrase(text: string, phrase: Phrase): boolean {
	const normalized = ` ${normalizeAnswer(text)
		.replace(/[.,!?;:"]/g, " ")
		.replace(/\s+/g, " ")} `;
	return phraseVariants(phrase).some((variant) =>
		normalized.includes(` ${variant} `),
	);
}

// Besedilo s popravki: <del> izvirnik, <ins> predlog; dotik pokaže razlago
function CorrectedText({
	text,
	corrections,
}: {
	text: string;
	corrections: Correction[];
}) {
	const [open, setOpen] = useState<number | null>(null);
	const parts: ReactNode[] = [];
	let cursor = 0;
	// popravke postavimo po vrsti; vsak išče svoj odlomek za prejšnjim
	const placed: { correction: Correction; index: number; at: number }[] = [];
	const used = new Set<number>();
	for (const [index, correction] of corrections.entries()) {
		let at = findSpan(text, correction.original);
		while (at >= 0 && used.has(at))
			at = findSpan(text, correction.original, at + 1);
		if (at >= 0) {
			used.add(at);
			placed.push({ correction, index, at });
		}
	}
	placed.sort((a, b) => a.at - b.at);
	for (const { correction, index, at } of placed) {
		if (at < cursor) continue;
		parts.push(text.slice(cursor, at));
		parts.push(
			<button
				key={index}
				type="button"
				className="correction"
				aria-expanded={open === index}
				onClick={() => setOpen(open === index ? null : index)}
			>
				<del>{correction.original}</del>
				{correction.suggestion && (
					<>
						{" "}
						<ins>{correction.suggestion}</ins>
					</>
				)}
				<span className="sr-only"> – pokaži razlago</span>
			</button>,
		);
		if (open === index) {
			parts.push(
				<span
					key={`${index}-note`}
					className="correction__note"
					role="note"
				>
					{correction.explanationSl}
				</span>,
			);
		}
		cursor = at + correction.original.length;
	}
	parts.push(text.slice(cursor));
	return (
		<div className="writing__text" lang="en">
			{parts}
		</div>
	);
}

// Pisni trener: pisanje, nato povratna informacija AI
function WritingTask({
	mission,
	task,
	onFinish,
	onBack,
}: TaskProps<"writing">) {
	const textareaId = useId();
	const [text, setText] = useState("");
	const [feedback, setFeedback] = useState<FeedbackResponse | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [showModel, setShowModel] = useState(false);
	const words = countWords(text);
	const phrases = task.usePhraseIds
		.map((id) => phrasesById.get(id))
		.filter((phrase): phrase is Phrase => phrase !== undefined);
	const canSubmit = words >= 30 && words <= 450 && !loading;
	const inRange = words >= task.minWords && words <= task.maxWords;

	async function submit() {
		setLoading(true);
		setError("");
		try {
			const response = await getWritingFeedback({
				taskId: task.id,
				genre: task.genre,
				promptSl: task.promptSl,
				text,
				minWords: task.minWords,
				maxWords: task.maxWords,
			});
			setFeedback(response);
			setShowModel(false);
		} catch (caught) {
			setError(
				caught instanceof AiError
					? caught.message
					: "Povratne informacije ni bilo mogoče dobiti.",
			);
		} finally {
			setLoading(false);
		}
	}

	function finish() {
		if (!feedback) return;
		const { content, organisation, vocabulary, accuracy } = feedback.bands;
		onFinish(
			{
				accuracy: (content + organisation + vocabulary + accuracy) / 20,
				items: 4,
				reviewPhraseIds: [],
			},
			feedback.mock
				? "Rezultat ni shranjen, ker AI ni nastavljen. Povratna informacija je le primer."
				: undefined,
		);
	}

	const header = (
		<header className="task-header">
			<button
				type="button"
				className="task-header__back"
				aria-label="Nazaj na misijo"
				data-ui-sound
				onClick={onBack}
			>
				<BackIcon />
			</button>
			<h1 className="writing__title">Pisni trener</h1>
			{feedback?.mock && (
				<span className="writing__mock">
					Primer povratne informacije
				</span>
			)}
		</header>
	);

	const brief = (
		<p className="writing__brief">
			<b>{WRITING_GENRE_LABELS[task.genre]}</b> · {task.minWords}–
			{task.maxWords} besed. {task.promptSl}
		</p>
	);

	if (feedback) {
		return (
			<main className="task writing">
				{header}
				{feedback.mock && (
					<p className="writing__mock-note" role="note">
						{MOCK_NOTICE}
					</p>
				)}
				{brief}
				<section className="task-card">
					<CorrectedText
						text={text}
						corrections={feedback.corrections}
					/>
					{feedback.corrections.length > 0 && (
						<p className="writing__hint">
							Dotakni se popravka za razlago.
						</p>
					)}
				</section>

				<section
					className="task-card writing__bands"
					aria-labelledby="bands-title"
				>
					<div className="writing__bands-head">
						<h2 id="bands-title">Merila (kot na maturi)</h2>
						<span>ocena: ~{feedback.level}</span>
					</div>
					<dl>
						{BAND_LABELS.map(([key, label]) => {
							const value = feedback.bands[key];
							return (
								<div key={key} className="writing__band">
									<dt>{label}</dt>
									<dd>
										<span
											className="writing__track"
											aria-hidden="true"
										>
											<span
												className={
													value >= 4
														? "writing__fill writing__fill--good"
														: "writing__fill"
												}
												style={{
													width: `${value * 20}%`,
												}}
											/>
										</span>
										<b>{value}/5</b>
									</dd>
								</div>
							);
						})}
					</dl>
				</section>

				{feedback.strengthsSl.length > 0 && (
					<section className="task-card">
						<h2 className="writing__subtitle">Kaj ti gre dobro</h2>
						<ul className="writing__strengths">
							{feedback.strengthsSl.map((strength) => (
								<li key={strength}>{strength}</li>
							))}
						</ul>
					</section>
				)}

				<section className="writing__next">
					<Tobi mood="encourage" size={32} />
					<div>
						<b>Naslednji korak</b>
						<span>{feedback.nextStepSl}</span>
					</div>
				</section>

				{showModel && feedback.modelAnswer && (
					<section className="task-card">
						<h2 className="writing__subtitle">Vzorčni odgovor</h2>
						<p className="writing__model" lang="en">
							{feedback.modelAnswer}
						</p>
					</section>
				)}

				<div className="task-actions">
					<div
						className={
							feedback.modelAnswer
								? "task-actions task-actions--split"
								: "task-actions"
						}
					>
						{feedback.modelAnswer && (
							<button
								type="button"
								className="task-secondary"
								data-ui-sound
								onClick={() => setShowModel(!showModel)}
							>
								{showModel ? "Skrij vzorec" : "Vzorčni odgovor"}
							</button>
						)}
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={() => setFeedback(null)}
						>
							Popravi besedilo
						</button>
					</div>
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						onClick={finish}
					>
						Zaključi korak
					</button>
				</div>
			</main>
		);
	}

	return (
		<main className="task writing">
			{header}
			{brief}
			<section className="task-card">
				<label htmlFor={textareaId} className="writing__label">
					Tvoje besedilo ({mission.title})
				</label>
				<textarea
					id={textareaId}
					className="writing__input"
					lang="en"
					spellCheck
					rows={12}
					value={text}
					onChange={(event) => setText(event.target.value)}
				/>
				<p
					className={
						inRange
							? "writing__count writing__count--ok"
							: "writing__count"
					}
					aria-live="polite"
				>
					{words} besed · cilj {task.minWords}–{task.maxWords}
					{words > 0 &&
						!inRange &&
						(words < task.minWords ? " · še premalo" : " · preveč")}
				</p>
			</section>

			<section className="task-card">
				<h2 className="writing__subtitle">Uporabi vsaj 3 fraze</h2>
				<ul className="writing__phrases">
					{phrases.map((phrase) => {
						const used = usesPhrase(text, phrase);
						return (
							<li
								key={phrase.id}
								className={
									used
										? "writing__phrase writing__phrase--used"
										: "writing__phrase"
								}
							>
								<span aria-hidden="true">
									{used ? "✓" : "○"}
								</span>
								<span lang="en">{phrase.en}</span>
								<span className="sr-only">
									{used ? " – uporabljeno" : " – še ne"}
								</span>
							</li>
						);
					})}
				</ul>
			</section>

			{error && (
				<p className="auth-error writing__error" role="alert">
					{error}
				</p>
			)}
			<div className="task-actions">
				<button
					type="button"
					className="task-primary"
					disabled={!canSubmit}
					data-ui-sound
					onClick={() => void submit()}
				>
					{loading ? "AI pregleduje besedilo …" : "Pošlji v pregled"}
				</button>
				{words < 30 && (
					<p className="task-hint">
						Za pregled napiši vsaj 30 besed.
					</p>
				)}
			</div>
			<p className="writing__privacy">
				Besedilo se pošlje AI ponudniku samo za pregled. Ne vpisuj
				osebnih podatkov.
			</p>
		</main>
	);
}

export default WritingTask;
