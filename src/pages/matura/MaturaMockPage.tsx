import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router";
import ListeningPlayer from "../../components/listening/ListeningPlayer";
import Transcript from "../../components/listening/Transcript";
import { Verdict } from "../../components/task/Feedback";
import { recordingsById } from "../../data/listening";
import { missions } from "../../data/missions";
import { getMaturaPrediction, getStrandLevels } from "../../game/mastery";
import {
	MATURA_MINUTES,
	addToHistory,
	buildMaturaSet,
	historyKey,
	isUseOfEnglishCorrect,
	parseHistory,
	scoreMatura,
	type MaturaAnswers,
	type MaturaAttempt,
	type MaturaPart,
	type MaturaSet,
} from "../../game/matura";
import { probeRecording } from "../../hooks/useListeningPlayer";
import type { ChoiceQuestion, UseOfEnglishItem } from "../../models/task";
import type { User } from "../../models/user";
import "../../components/task/Task.css";
import "../tasks/UseOfEnglishTask/UseOfEnglishTask.css";
import "./MaturaMockPage.css";

const PART_LABELS: Record<MaturaPart, string> = {
	reading: "Bralno razumevanje",
	useOfEnglish: "Raba jezika",
	listening: "Slušno razumevanje",
};

const TFNG = "True|False|Not given";

function formatClock(ms: number): string {
	const total = Math.max(0, Math.ceil(ms / 1000));
	return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

interface PartProps {
	answers: MaturaAnswers;
	reveal: boolean;
	onAnswer: (id: string, value: number | string) => void;
}

function Questions({
	questions,
	answers,
	reveal,
	onAnswer,
}: PartProps & { questions: ChoiceQuestion[] }) {
	return (
		<ol className="choice-list">
			{questions.map((question, index) => {
				const selected = answers[question.id];
				return (
					<li key={question.id}>
						<fieldset className="choice">
							<legend className="choice__prompt">
								<span className="choice__number">
									{index + 1}.
								</span>
								{question.prompt}
							</legend>
							<div
								className={
									question.options.join("|") === TFNG
										? "choice__options choice__options--segmented"
										: "choice__options"
								}
							>
								{question.options.map((option, optionIndex) => {
									let className = "choice__option";
									if (
										reveal &&
										optionIndex === question.answer
									)
										className += " choice__option--correct";
									else if (reveal && optionIndex === selected)
										className += " choice__option--wrong";
									return (
										<label
											key={option}
											className={className}
										>
											<input
												type="radio"
												name={`matura-${question.id}`}
												checked={
													selected === optionIndex
												}
												disabled={reveal}
												data-ui-sound
												onChange={() =>
													onAnswer(
														question.id,
														optionIndex,
													)
												}
											/>
											{option}
										</label>
									);
								})}
							</div>
							{reveal && (
								<div
									className={`task-feedback task-feedback--${selected === question.answer ? "correct" : "wrong"}`}
								>
									<Verdict
										correct={selected === question.answer}
									/>
									{question.explanationSl && (
										<span>{question.explanationSl}</span>
									)}
								</div>
							)}
						</fieldset>
					</li>
				);
			})}
		</ol>
	);
}

function UseOfEnglishItemView({
	item,
	index,
	answers,
	reveal,
	onAnswer,
}: PartProps & { item: UseOfEnglishItem; index: number }) {
	const inputId = useId();
	const [before, after] = item.sentence.split("___");
	const answer = answers[item.id];
	const correct = isUseOfEnglishCorrect(item, answer);
	const expected =
		item.kind === "mcCloze" ? item.options[item.answer] : item.accepted[0];
	return (
		<li className="choice">
			<p className="matura-uoe__sentence" lang="en">
				<span className="choice__number">{index + 1}.</span>
				{before}
				<span className="uoe-task__gap">
					<span className="sr-only">vrzel</span>
				</span>
				{after}
				{item.kind === "wordFormation" && (
					<b className="matura-uoe__base">
						{" "}
						({item.base.toUpperCase()})
					</b>
				)}
			</p>
			{item.kind === "mcCloze" ? (
				<div className="choice__options choice__options--segmented matura-uoe__options">
					{item.options.map((option, optionIndex) => {
						let className = "choice__option";
						if (reveal && optionIndex === item.answer)
							className += " choice__option--correct";
						else if (reveal && optionIndex === answer)
							className += " choice__option--wrong";
						return (
							<label key={option} className={className} lang="en">
								<input
									type="radio"
									name={`matura-${item.id}`}
									checked={answer === optionIndex}
									disabled={reveal}
									onChange={() =>
										onAnswer(item.id, optionIndex)
									}
								/>
								{option}
							</label>
						);
					})}
				</div>
			) : (
				<div className="uoe-task__field">
					<label htmlFor={inputId}>Tvoj odgovor</label>
					<input
						id={inputId}
						lang="en"
						autoComplete="off"
						autoCapitalize="off"
						spellCheck={false}
						value={typeof answer === "string" ? answer : ""}
						readOnly={reveal}
						onChange={(event) =>
							onAnswer(item.id, event.target.value)
						}
					/>
				</div>
			)}
			{reveal && (
				<div
					className={`task-feedback task-feedback--${correct ? "correct" : "wrong"}`}
				>
					<Verdict correct={correct} />
					{!correct && (
						<span>
							Pravilno: <b lang="en">{expected}</b>
						</span>
					)}
				</div>
			)}
		</li>
	);
}

function Panel({
	part,
	set,
	...props
}: PartProps & { part: MaturaPart; set: MaturaSet }) {
	if (part === "reading") {
		return (
			<>
				<article className="task-card matura__text">
					<p className="task-card__label">Besedilo</p>
					<h2 lang="en">{set.reading.title}</h2>
					{set.reading.text.split("\n\n").map((paragraph, index) => (
						<p key={index} lang="en">
							{paragraph.replace(/\*\*/g, "")}
						</p>
					))}
				</article>
				<Questions questions={set.reading.questions} {...props} />
			</>
		);
	}
	if (part === "useOfEnglish") {
		return (
			<ol className="choice-list">
				{set.useOfEnglish.map((item, index) => (
					<UseOfEnglishItemView
						key={item.id}
						item={item}
						index={index}
						{...props}
					/>
				))}
			</ol>
		);
	}
	const recording = set.listening
		? recordingsById.get(set.listening.recordingId)
		: undefined;
	if (!set.listening || !recording) return null;
	return (
		<>
			<ListeningPlayer recording={recording} mode="matura" slow={false} />
			<div className="matura__gap" />
			<Questions questions={set.listening.questions} {...props} />
			{props.reveal && (
				<details className="task-card matura__transcript">
					<summary>Prepis posnetka</summary>
					<Transcript recording={recording} />
				</details>
			)}
		</>
	);
}

function History({ history }: { history: MaturaAttempt[] }) {
	if (history.length === 0) return null;
	const date = new Intl.DateTimeFormat("sl-SI", {
		day: "numeric",
		month: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
	return (
		<section className="task-card matura__history">
			<h2>Zadnji poskusi</h2>
			<ul>
				{history.map((attempt) => (
					<li key={attempt.at}>
						<span>{date.format(attempt.at)}</span>
						<span className="matura__history-parts">
							{(Object.keys(PART_LABELS) as MaturaPart[])
								.filter((part) => attempt.scores[part])
								.map(
									(part) =>
										`${PART_LABELS[part].split(" ")[0]} ${attempt.scores[part]!.correct}/${attempt.scores[part]!.total}`,
								)
								.join(" · ")}
						</span>
						<b>{attempt.percent} %</b>
					</li>
				))}
			</ul>
		</section>
	);
}

// Matura vadba: časovno omejen mešan sklop, rezultati samo v localStorage
function MaturaMockPage({ user }: { user: User }) {
	const navigate = useNavigate();
	const [listeningAvailable, setListeningAvailable] = useState<
		boolean | null
	>(null);
	const [set, setSet] = useState<MaturaSet | null>(null);
	const [part, setPart] = useState<MaturaPart>("reading");
	const [answers, setAnswers] = useState<MaturaAnswers>({});
	const [endsAt, setEndsAt] = useState(0);
	const [now, setNow] = useState(() => Date.now());
	const [result, setResult] = useState<MaturaAttempt | null>(null);
	const [history, setHistory] = useState<MaturaAttempt[]>(() =>
		parseHistory(localStorage.getItem(historyKey(user.id))),
	);
	const predicted = getMaturaPrediction(
		getStrandLevels(missions, user.missionProgress),
	).band;

	useEffect(() => {
		let cancelled = false;
		void probeRecording("media-podcast").then((available) => {
			if (!cancelled) setListeningAvailable(available);
		});
		return () => {
			cancelled = true;
		};
	}, []);

	const submit = useCallback(() => {
		if (!set) return;
		const attempt = scoreMatura(set, answers);
		const next = addToHistory(history, attempt);
		localStorage.setItem(historyKey(user.id), JSON.stringify(next));
		setHistory(next);
		setResult(attempt);
		window.scrollTo({ top: 0 });
	}, [answers, history, set, user.id]);

	const running = set !== null && result === null;
	const submitRef = useRef(submit);
	useEffect(() => {
		submitRef.current = submit;
	}, [submit]);

	// ura teče vsako sekundo; ko čas poteče, se vadba sama odda
	useEffect(() => {
		if (!running) return;
		const interval = window.setInterval(() => {
			const time = Date.now();
			setNow(time);
			if (time >= endsAt) submitRef.current();
		}, 1000);
		return () => window.clearInterval(interval);
	}, [endsAt, running]);
	const remaining = endsAt - now;

	function start() {
		setSet(
			buildMaturaSet(missions, predicted, listeningAvailable === true),
		);
		setAnswers({});
		setResult(null);
		setPart("reading");
		const startedAt = Date.now();
		setNow(startedAt);
		setEndsAt(startedAt + MATURA_MINUTES * 60_000);
	}

	const parts: MaturaPart[] = set?.listening
		? ["reading", "useOfEnglish", "listening"]
		: ["reading", "useOfEnglish"];
	const answered = Object.values(answers).filter(
		(value) => value !== undefined && value !== "",
	).length;
	const totalItems = set
		? set.reading.questions.length +
			set.useOfEnglish.length +
			(set.listening?.questions.length ?? 0)
		: 0;

	const header = (
		<header className="task-header">
			<button
				type="button"
				className="task-header__back"
				aria-label="Zapri"
				data-ui-sound
				onClick={() => navigate("/")}
			>
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.2"
					strokeLinecap="round"
					aria-hidden="true"
				>
					<path d="M6 6l12 12M18 6L6 18" />
				</svg>
			</button>
			<h1 className="matura__title">Matura vadba</h1>
			{running && (
				<span
					className={
						remaining < 5 * 60_000
							? "matura__timer matura__timer--low"
							: "matura__timer"
					}
					role="timer"
					aria-label="Preostali čas"
				>
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.2"
						strokeLinecap="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="13" r="8" />
						<path d="M12 9v4l2 2M9 2h6" />
					</svg>
					{formatClock(remaining)}
				</span>
			)}
		</header>
	);

	if (!set) {
		return (
			<main className="task matura">
				{header}
				<section className="task-card">
					<p className="matura__intro">
						Mešan sklop kot na maturi: besedilo z vprašanji, 8
						postavk rabe jezika
						{listeningAvailable
							? " in posnetek (predvajaš ga lahko dvakrat)"
							: ""}
						. Na voljo imaš {MATURA_MINUTES} minut, med deli lahko
						prosto preklapljaš.
					</p>
					<p className="matura__intro">
						Raven besedila: <b>{predicted ?? "B1"}</b>
						{predicted
							? " (tvoja napovedana raven ali višja)"
							: " (napoved še ni na voljo)"}
						. Rezultati se ne štejejo v misije, shranijo se le na
						tej napravi.
					</p>
				</section>
				<div className="task-actions">
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						disabled={listeningAvailable === null}
						onClick={start}
					>
						{listeningAvailable === null
							? "Pripravljam …"
							: "Začni vadbo"}
					</button>
				</div>
				<History history={history} />
			</main>
		);
	}

	return (
		<main className="task matura">
			{header}
			{result && (
				<section
					className="matura-report"
					aria-labelledby="report-title"
				>
					<h2 id="report-title">Rezultat: {result.percent} %</h2>
					<ul>
						{parts.map((name) => {
							const score = result.scores[name]!;
							return (
								<li key={name}>
									<span>{PART_LABELS[name]}</span>
									<span
										className="matura-report__track"
										aria-hidden="true"
									>
										<span
											style={{
												width: `${(score.correct / score.total) * 100}%`,
											}}
										/>
									</span>
									<b>
										{score.correct}/{score.total}
									</b>
								</li>
							);
						})}
					</ul>
					<p>Spodaj si oglej pravilne odgovore po delih.</p>
					<div className="task-actions task-actions--split">
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={() => setSet(null)}
						>
							Zgodovina
						</button>
						<button
							type="button"
							className="task-primary"
							data-ui-sound
							onClick={start}
						>
							Nova vadba
						</button>
					</div>
				</section>
			)}

			<div
				className="matura__tabs"
				role="tablist"
				aria-label="Deli vadbe"
			>
				{parts.map((name, index) => (
					<button
						key={name}
						type="button"
						role="tab"
						id={`tab-${name}`}
						aria-selected={part === name}
						aria-controls={`panel-${name}`}
						className="matura__tab"
						data-ui-sound
						onClick={() => setPart(name)}
					>
						<span className="matura__tab-number">{index + 1}.</span>{" "}
						{PART_LABELS[name]}
					</button>
				))}
			</div>

			{parts.map((name) => (
				<section
					key={name}
					id={`panel-${name}`}
					role="tabpanel"
					aria-labelledby={`tab-${name}`}
					hidden={part !== name}
					className="matura__panel"
				>
					<Panel
						part={name}
						set={set}
						answers={answers}
						reveal={result !== null}
						onAnswer={(id, value) =>
							setAnswers((previous) => ({
								...previous,
								[id]: value,
							}))
						}
					/>
				</section>
			))}

			{!result && (
				<div className="task-actions">
					<p className="task-hint">
						Odgovorjeno: {answered} / {totalItems}
					</p>
					{part !== parts[parts.length - 1] && (
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={() => {
								setPart(parts[parts.indexOf(part) + 1]);
								window.scrollTo({ top: 0 });
							}}
						>
							Naslednji del:{" "}
							{PART_LABELS[parts[parts.indexOf(part) + 1]]}
						</button>
					)}
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						onClick={submit}
					>
						Oddaj
					</button>
				</div>
			)}
		</main>
	);
}

export default MaturaMockPage;
