import { useState } from "react";
import { Feedback } from "../../../components/task/Feedback";
import { BackIcon } from "../../../components/task/TaskHeader";
import { useFeedbackAudio } from "../../../hooks/useFeedbackAudio";
import { useGameSession } from "../../../hooks/useGameSession";
import type { TaskProps } from "../types";
import "./RegisterTask.css";

// Približna formalnost naslovnika za statično lestvico (0 = sproščeno, 1 = uradno)
function formality(recipient: string): number {
	const lower = recipient.toLowerCase();
	if (/prijatelj|sošol|brat|sestr|bratran|sestrič|cimer|vrstnik/.test(lower))
		return 0.12;
	if (
		/učitelj|razredni|trener|mentor|sosed|profesor|skupin|prostovoljc/.test(
			lower,
		)
	)
		return 0.55;
	return 0.92;
}

// Register: neformalno sporočilo preoblikuješ za drugega naslovnika
function RegisterTask({ step, task, onFinish, onBack }: TaskProps<"register">) {
	const { dispatch, firstTryCorrect } = useGameSession({
		taskType: "register",
		itemIds: task.items.map((item) => item.id),
	});
	const { play } = useFeedbackAudio();
	const [index, setIndex] = useState(0);
	const [choice, setChoice] = useState<number | null>(null);
	const item = task.items[index];
	const isLast = index === task.items.length - 1;
	const answered = choice !== null;
	const position = formality(item.recipientSl);

	function choose(optionIndex: number) {
		if (answered) return;
		const correct = optionIndex === item.answer;
		dispatch({ type: "answer", itemId: item.id, correct });
		if (!correct)
			dispatch({ type: "answer", itemId: item.id, correct: true });
		setChoice(optionIndex);
		play(correct);
	}

	function next() {
		if (isLast) {
			onFinish({
				accuracy: firstTryCorrect / task.items.length,
				items: task.items.length,
				reviewPhraseIds: [],
			});
			return;
		}
		setIndex(index + 1);
		setChoice(null);
	}

	return (
		<main className="task register-task">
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
				<h1 className="register-task__title">
					{step.labelSl}: register
				</h1>
				<span className="register-task__count" aria-live="polite">
					{index + 1}/{task.items.length}
				</span>
			</header>

			<section key={item.id}>
				<p className="task-card__label">Neformalno sporočilo</p>
				<p className="register-task__bubble" lang="en">
					{item.informal}
				</p>

				<div className="task-card register-task__scale">
					<p className="register-task__who">
						Komu pišeš? <b>{item.recipientSl}</b>
					</p>
					<div className="register-task__bar" aria-hidden="true">
						<span
							className="register-task__marker"
							style={{ left: `calc(${position * 100}% - 13px)` }}
						/>
					</div>
					<div className="register-task__ends" aria-hidden="true">
						<span>sproščeno</span>
						<span>nevtralno</span>
						<span>uradno</span>
					</div>
				</div>

				<h2 className="register-task__question">
					Katera različica je primerna za naslovnika (
					{item.recipientSl})?
				</h2>
				<div className="register-task__options">
					{item.options.map((option, optionIndex) => {
						let className = "register-task__option";
						let mark = "";
						if (answered && optionIndex === item.answer) {
							className += " register-task__option--correct";
							mark = "✓ ";
						} else if (answered && optionIndex === choice) {
							className += " register-task__option--wrong";
							mark = "✗ ";
						}
						return (
							<button
								key={option}
								type="button"
								className={className}
								lang="en"
								aria-disabled={answered}
								data-ui-sound
								onClick={() => choose(optionIndex)}
							>
								{mark && <span aria-hidden="true">{mark}</span>}
								{option}
							</button>
						);
					})}
				</div>

				{answered && (
					<Feedback correct={choice === item.answer}>
						<span>{item.feedbackSl}</span>
					</Feedback>
				)}
			</section>

			{answered && (
				<div className="task-actions">
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						onClick={next}
						autoFocus
					>
						{isLast ? "Zaključi" : "Naslednje sporočilo"}
					</button>
				</div>
			)}
		</main>
	);
}

export default RegisterTask;
