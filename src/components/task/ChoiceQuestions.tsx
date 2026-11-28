import { useState, type ReactNode } from "react";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useGameSession } from "../../hooks/useGameSession";
import type { ChoiceQuestion } from "../../models/task";
import { Verdict } from "./Feedback";
import "./Task.css";

export interface ChoiceOutcome {
	firstTryCorrect: number;
	total: number;
	wrongIds: string[];
}

interface ChoiceQuestionsProps {
	taskType: string;
	questions: ChoiceQuestion[];
	// vsebina pred vprašanji (besedilo, vir …)
	children?: ReactNode;
	checkLabel?: string;
	// prikaže se po preverjanju, npr. prepis posnetka
	afterCheck?: ReactNode;
	onCheck?: () => void;
	onFinish: (outcome: ChoiceOutcome) => void;
}

const TFNG = "True|False|Not given";

// Vprašanja z izbiro, ocenjena vsa naenkrat z gumbom "Preveri odgovore"
function ChoiceQuestions({
	taskType,
	questions,
	children,
	checkLabel = "Preveri odgovore",
	afterCheck,
	onCheck,
	onFinish,
}: ChoiceQuestionsProps) {
	const { dispatch, result, firstTryCorrect, erroredItemIds } =
		useGameSession({
			taskType,
			itemIds: questions.map((question) => question.id),
		});
	const { play } = useFeedbackAudio();
	const [answers, setAnswers] = useState<Record<string, number>>({});
	const checked = result !== null;
	const answeredCount = questions.filter(
		(question) => answers[question.id] !== undefined,
	).length;

	function check() {
		let allCorrect = true;
		for (const question of questions) {
			const correct = answers[question.id] === question.answer;
			if (!correct) allCorrect = false;
			dispatch({ type: "answer", itemId: question.id, correct });
			// napačne postavke razrešimo, ko pokažemo pravilen odgovor
			if (!correct) {
				dispatch({
					type: "answer",
					itemId: question.id,
					correct: true,
				});
			}
		}
		play(allCorrect ? "complete" : true);
		onCheck?.();
	}

	return (
		<>
			{children}
			<ol className="choice-list">
				{questions.map((question, index) => {
					const segmented = question.options.join("|") === TFNG;
					const selected = answers[question.id];
					const correct = selected === question.answer;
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
										segmented
											? "choice__options choice__options--segmented"
											: "choice__options"
									}
								>
									{question.options.map(
										(option, optionIndex) => {
											let className = "choice__option";
											let mark = "";
											if (
												checked &&
												optionIndex === question.answer
											) {
												className +=
													" choice__option--correct";
												mark = "✓";
											} else if (
												checked &&
												optionIndex === selected
											) {
												className +=
													" choice__option--wrong";
												mark = "✗";
											}
											return (
												<label
													key={option}
													className={className}
												>
													<input
														type="radio"
														name={question.id}
														value={optionIndex}
														checked={
															selected ===
															optionIndex
														}
														disabled={checked}
														data-ui-sound
														onChange={() =>
															setAnswers(
																(previous) => ({
																	...previous,
																	[question.id]:
																		optionIndex,
																}),
															)
														}
													/>
													{mark && (
														<span
															className="choice__mark"
															aria-hidden="true"
														>
															{mark}
														</span>
													)}
													{option}
													{checked &&
														optionIndex ===
															question.answer && (
															<span className="sr-only">
																{" "}
																(pravilen
																odgovor)
															</span>
														)}
												</label>
											);
										},
									)}
								</div>
								{checked && (
									<div
										className={`task-feedback task-feedback--${correct ? "correct" : "wrong"}`}
									>
										<Verdict correct={correct} />
										{question.explanationSl && (
											<span>
												{question.explanationSl}
											</span>
										)}
									</div>
								)}
							</fieldset>
						</li>
					);
				})}
			</ol>

			{checked && afterCheck}

			<div className="task-actions">
				{checked ? (
					<>
						<p className="task-hint" role="status">
							Pravilno v prvem poskusu: {firstTryCorrect} /{" "}
							{questions.length}
						</p>
						<button
							type="button"
							className="task-primary"
							data-ui-sound
							onClick={() =>
								onFinish({
									firstTryCorrect,
									total: questions.length,
									wrongIds: erroredItemIds,
								})
							}
						>
							Naprej
						</button>
					</>
				) : (
					<>
						<button
							type="button"
							className="task-primary"
							disabled={answeredCount < questions.length}
							onClick={check}
						>
							{checkLabel}
						</button>
						{answeredCount < questions.length && (
							<p className="task-hint">
								Odgovorjeno: {answeredCount} /{" "}
								{questions.length}
							</p>
						)}
					</>
				)}
			</div>
		</>
	);
}

export default ChoiceQuestions;
