import { useId, useState, type FormEvent } from "react";
import { Feedback } from "../../../components/task/Feedback";
import TaskHeader from "../../../components/task/TaskHeader";
import { useFeedbackAudio } from "../../../hooks/useFeedbackAudio";
import { useGameSession } from "../../../hooks/useGameSession";
import type { UseOfEnglishItem } from "../../../models/task";
import { isAcceptedAnswer } from "../../../utils/answers";
import type { TaskProps } from "../types";
import "./UseOfEnglishTask.css";

const KIND_LABELS: Record<UseOfEnglishItem["kind"], string> = {
	wordFormation: "Tvorjenje besed",
	openCloze: "Vstavi manjkajočo besedo",
	mcCloze: "Izberi pravo možnost",
};

function correctAnswer(item: UseOfEnglishItem): string {
	return item.kind === "mcCloze"
		? item.options[item.answer]
		: item.accepted[0];
}

// Poved z vrzeljo; po preverjanju je v vrzeli pravilen odgovor
function Sentence({
	item,
	filled,
}: {
	item: UseOfEnglishItem;
	filled?: string;
}) {
	const [before, after] = item.sentence.split("___");
	return (
		<p className="uoe-task__sentence" lang="en">
			{before}
			<span
				className={
					filled
						? "uoe-task__gap uoe-task__gap--filled"
						: "uoe-task__gap"
				}
			>
				{filled ?? <span className="sr-only">vrzel</span>}
			</span>
			{after}
		</p>
	);
}

// Raba jezika: ena postavka naenkrat
function UseOfEnglishTask({
	step,
	task,
	onFinish,
	onBack,
}: TaskProps<"useOfEnglish">) {
	const inputId = useId();
	const { dispatch, resolvedCount, erroredItemIds, firstTryCorrect } =
		useGameSession({
			taskType: "useOfEnglish",
			itemIds: task.items.map((item) => item.id),
		});
	const { play } = useFeedbackAudio();
	const [index, setIndex] = useState(0);
	const [typed, setTyped] = useState("");
	const [choice, setChoice] = useState<number | null>(null);
	const [verdict, setVerdict] = useState<boolean | null>(null);
	const item = task.items[index];
	const isLast = index === task.items.length - 1;

	function check(event?: FormEvent) {
		event?.preventDefault();
		if (verdict !== null) return;
		const correct =
			item.kind === "mcCloze"
				? choice === item.answer
				: isAcceptedAnswer(typed, item.accepted);
		dispatch({ type: "answer", itemId: item.id, correct });
		// napačno postavko razrešimo, ko pokažemo pravilen odgovor
		if (!correct)
			dispatch({ type: "answer", itemId: item.id, correct: true });
		setVerdict(correct);
		play(correct);
	}

	function next() {
		if (isLast) {
			const missed = new Set([...erroredItemIds]);
			const reviewPhraseIds = task.items
				.filter((entry) => missed.has(entry.id) && entry.phraseId)
				.map((entry) => entry.phraseId!);
			onFinish({
				accuracy: firstTryCorrect / task.items.length,
				items: task.items.length,
				reviewPhraseIds,
			});
			return;
		}
		setIndex(index + 1);
		setTyped("");
		setChoice(null);
		setVerdict(null);
	}

	const canCheck =
		item.kind === "mcCloze" ? choice !== null : typed.trim() !== "";

	return (
		<main className="task uoe-task">
			<TaskHeader
				title={`${step.labelSl}: raba jezika`}
				done={resolvedCount}
				total={task.items.length}
				onBack={onBack}
			/>
			<section className="task-card" key={item.id}>
				<p className="task-card__label">{KIND_LABELS[item.kind]}</p>
				<Sentence
					item={item}
					filled={
						verdict !== null
							? verdict && item.kind !== "mcCloze"
								? typed.trim()
								: correctAnswer(item)
							: undefined
					}
				/>
				{item.kind === "wordFormation" && (
					<p className="uoe-task__base">
						Osnovna beseda:{" "}
						<b lang="en">{item.base.toUpperCase()}</b>
					</p>
				)}

				<form onSubmit={check}>
					{item.kind === "mcCloze" ? (
						<fieldset className="uoe-task__options">
							<legend className="sr-only">Možnosti</legend>
							{item.options.map((option, optionIndex) => {
								let className = "choice__option";
								if (
									verdict !== null &&
									optionIndex === item.answer
								)
									className += " choice__option--correct";
								else if (
									verdict !== null &&
									optionIndex === choice
								)
									className += " choice__option--wrong";
								return (
									<label
										key={option}
										className={className}
										lang="en"
									>
										<input
											type="radio"
											name={item.id}
											checked={choice === optionIndex}
											disabled={verdict !== null}
											data-ui-sound
											onChange={() =>
												setChoice(optionIndex)
											}
										/>
										{verdict !== null &&
											optionIndex === item.answer && (
												<span
													className="choice__mark"
													aria-hidden="true"
												>
													✓
												</span>
											)}
										{option}
									</label>
								);
							})}
						</fieldset>
					) : (
						<div className="uoe-task__field">
							<label htmlFor={inputId}>Tvoj odgovor</label>
							<input
								id={inputId}
								lang="en"
								autoComplete="off"
								autoCapitalize="off"
								spellCheck={false}
								value={typed}
								readOnly={verdict !== null}
								onChange={(event) =>
									setTyped(event.target.value)
								}
							/>
						</div>
					)}

					{verdict === null && (
						<div className="task-actions">
							<button
								type="submit"
								className="task-primary"
								disabled={!canCheck}
							>
								Preveri
							</button>
						</div>
					)}
				</form>

				{verdict !== null && (
					<Feedback correct={verdict}>
						{!verdict && (
							<span>
								Pravilno: <b lang="en">{correctAnswer(item)}</b>
								{item.kind !== "mcCloze" &&
									item.accepted.length > 1 && (
										<>
											{" "}
											(sprejeto tudi:{" "}
											{item.accepted.slice(1).join(", ")})
										</>
									)}
							</span>
						)}
					</Feedback>
				)}
			</section>

			{verdict !== null && (
				<div className="task-actions">
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						onClick={next}
						autoFocus
					>
						{isLast ? "Zaključi" : "Naprej"}
					</button>
				</div>
			)}
		</main>
	);
}

export default UseOfEnglishTask;
