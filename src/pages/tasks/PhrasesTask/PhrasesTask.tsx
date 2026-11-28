import { useEffect, useState } from "react";
import TaskHeader from "../../../components/task/TaskHeader";
import { PHRASE_KIND_LABELS } from "../../../data/labels";
import { phrasesById } from "../../../data/missions";
import { useFeedbackAudio } from "../../../hooks/useFeedbackAudio";
import { useGameSession } from "../../../hooks/useGameSession";
import { usePhraseAudio } from "../../../hooks/usePhraseAudio";
import { getPhraseForm, type Phrase } from "../../../models/phrase";
import { shuffle } from "../../../utils/shuffle";
import type { TaskProps } from "../types";
import "./PhrasesTask.css";

function SpeakerIcon() {
	return (
		<svg
			width="22"
			height="22"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M4 9v6h4l5 4V5L8 9H4z" />
			<path d="M16 9a4 4 0 0 1 0 6" />
			<path d="M18.5 6.5a8 8 0 0 1 0 11" />
		</svg>
	);
}

// Primer, v katerem je fraza krepko izpisana
function Example({ phrase }: { phrase: Phrase }) {
	const form = getPhraseForm(phrase);
	const start = phrase.example.toLowerCase().indexOf(form.toLowerCase());
	if (start < 0) return <>{phrase.example}</>;
	return (
		<>
			{phrase.example.slice(0, start)}
			<b>{phrase.example.slice(start, start + form.length)}</b>
			{phrase.example.slice(start + form.length)}
		</>
	);
}

export function PhraseCard({ phrase }: { phrase: Phrase }) {
	const { play, playingId } = usePhraseAudio();
	return (
		<article className="phrase-card">
			<span className="phrase-card__kind">
				{PHRASE_KIND_LABELS[phrase.kind]}
			</span>
			<div className="phrase-card__head">
				<h2 className="phrase-card__en" lang="en">
					{phrase.en}
				</h2>
				<button
					type="button"
					className={
						playingId === phrase.id
							? "phrase-card__say phrase-card__say--playing"
							: "phrase-card__say"
					}
					aria-label={`Poslušaj izgovorjavo: ${phrase.en}`}
					onClick={() => play(phrase)}
				>
					<SpeakerIcon />
				</button>
			</div>
			<p className="phrase-card__definition" lang="en">
				{phrase.definition}
			</p>
			<p className="phrase-card__sl">SL: {phrase.sl}</p>
			<p className="phrase-card__example" lang="en">
				<Example phrase={phrase} />
			</p>
			{phrase.family && (
				<section
					className="phrase-card__family"
					aria-label="Besedna družina"
				>
					<h3>Besedna družina</h3>
					<ul>
						{phrase.family.map((member) => (
							<li key={member.word}>
								<b lang="en">{member.word}</b>
								<span>{member.pos}</span>
							</li>
						))}
					</ul>
				</section>
			)}
		</article>
	);
}

interface MatchProps {
	phrases: Phrase[];
	onDone: (missedIds: string[], firstTryCorrect: number) => void;
}

// Poveži frazo z razlago; logika parov je enaka kot v nekdanji igri Poveži besede
function PhraseMatch({ phrases, onDone }: MatchProps) {
	const { dispatch, resolvedCount, result, erroredItemIds, firstTryCorrect } =
		useGameSession({
			taskType: "phrases",
			itemIds: phrases.map((phrase) => phrase.id),
		});
	const { play: playFeedback } = useFeedbackAudio();
	const [left] = useState(() => shuffle(phrases));
	const [right] = useState(() => shuffle(phrases));
	const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
	const [selectedRight, setSelectedRight] = useState<string | null>(null);
	const [solved, setSolved] = useState<Set<string>>(new Set());
	const [wrong, setWrong] = useState<{ left: string; right: string } | null>(
		null,
	);

	useEffect(() => {
		if (!wrong) return;
		const timer = setTimeout(() => setWrong(null), 600);
		return () => clearTimeout(timer);
	}, [wrong]);

	function select(column: "left" | "right", id: string) {
		if (result !== null || wrong || solved.has(id)) return;
		const leftId = column === "left" ? id : selectedLeft;
		const rightId = column === "right" ? id : selectedRight;
		if (leftId === null || rightId === null) {
			playFeedback("tap");
			setSelectedLeft(leftId);
			setSelectedRight(rightId);
			return;
		}
		const correct = leftId === rightId;
		dispatch({ type: "answer", itemId: leftId, correct });
		playFeedback(correct);
		if (correct) {
			setSolved((previous) => new Set(previous).add(leftId));
		} else {
			setWrong({ left: leftId, right: rightId });
		}
		setSelectedLeft(null);
		setSelectedRight(null);
	}

	function renderItem(phrase: Phrase, column: "left" | "right") {
		const isSolved = solved.has(phrase.id);
		const isSelected =
			(column === "left" ? selectedLeft : selectedRight) === phrase.id;
		const isWrong = wrong !== null && wrong[column] === phrase.id;
		let className = `phrase-match__item phrase-match__item--${column}`;
		if (isSolved) className += " phrase-match__item--solved";
		else if (isWrong) className += " phrase-match__item--wrong";
		else if (isSelected) className += " phrase-match__item--selected";
		return (
			<button
				key={phrase.id}
				type="button"
				className={className}
				disabled={isSolved}
				aria-pressed={isSelected}
				lang="en"
				onClick={() => select(column, phrase.id)}
			>
				{isSolved && <span aria-hidden="true">✓ </span>}
				{column === "left" ? phrase.en : phrase.definition}
			</button>
		);
	}

	return (
		<>
			<p className="phrase-match__intro" aria-live="polite">
				Poveži frazo z razlago. Povezanih: {resolvedCount} /{" "}
				{phrases.length}
				{wrong && " · Ta par ni pravilen."}
			</p>
			<div className="phrase-match">
				<div className="phrase-match__column" aria-label="Fraze">
					{left.map((phrase) => renderItem(phrase, "left"))}
				</div>
				<div className="phrase-match__column" aria-label="Razlage">
					{right.map((phrase) => renderItem(phrase, "right"))}
				</div>
			</div>
			{result !== null && (
				<div className="task-actions">
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						autoFocus
						onClick={() => onDone(erroredItemIds, firstTryCorrect)}
					>
						Zaključi
					</button>
				</div>
			)}
		</>
	);
}

// Fraze: najprej kartice (Še vadim / Znam), nato povezovanje z razlagami
function PhrasesTask({ step, task, onFinish, onBack }: TaskProps<"phrases">) {
	const phrases = task.phraseIds
		.map((id) => phrasesById.get(id))
		.filter((phrase): phrase is Phrase => phrase !== undefined);
	const [index, setIndex] = useState(0);
	const [practising, setPractising] = useState<string[]>([]);
	const inCards = index < phrases.length;

	function rate(stillPractising: boolean) {
		if (stillPractising)
			setPractising((previous) => [...previous, phrases[index].id]);
		setIndex(index + 1);
	}

	return (
		<main className="task phrases-task">
			<TaskHeader
				title={inCards ? step.labelSl : `${step.labelSl}: poveži`}
				done={inCards ? index : phrases.length}
				total={phrases.length}
				onBack={onBack}
			/>
			{inCards ? (
				<>
					<PhraseCard
						key={phrases[index].id}
						phrase={phrases[index]}
					/>
					<div className="task-actions task-actions--split">
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={() => rate(true)}
						>
							Še vadim
						</button>
						<button
							type="button"
							className="task-primary"
							data-ui-sound
							onClick={() => rate(false)}
						>
							Znam
						</button>
					</div>
					<p className="task-hint">
						»Še vadim« doda frazo v ponavljanje.
					</p>
				</>
			) : (
				<PhraseMatch
					phrases={phrases}
					onDone={(missedIds, firstTryCorrect) =>
						onFinish({
							accuracy: firstTryCorrect / phrases.length,
							items: phrases.length,
							reviewPhraseIds: [
								...new Set([...practising, ...missedIds]),
							],
						})
					}
				/>
			)}
		</main>
	);
}

export default PhrasesTask;
