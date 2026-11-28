import { useEffect } from "react";
import { phrasesById } from "../../data/missions";
import { useProgress } from "../../hooks/useProgress";
import { useStepSave } from "../../hooks/useStepSave";
import type { StepAttempt } from "../../services/progress";
import { plural } from "../../utils/plural";
import Tobi from "../mascot/Tobi";
import { RewardIcon } from "../RewardIcon";
import "./Task.css";

interface StepResultProps {
	missionId: string;
	stepId: string;
	stepLabel: string;
	attempt: StepAttempt;
	// ni shranjeno (npr. AI v načinu brez ključa)
	unsaved?: string;
	nextLabel: string | null;
	onNext: () => void;
	onReplay: () => void;
	onBack: () => void;
}

function message(accuracy: number) {
	if (accuracy >= 0.9) return "Odlično! Kar tako naprej.";
	if (accuracy >= 0.7) return "Zelo dobro.";
	if (accuracy >= 0.5)
		return "Dobro. Napake bodo prišle na vrsto pri ponavljanju.";
	return "Vsak poskus šteje. Fraze, ki jih še vadiš, te počakajo pri ponavljanju.";
}

// Zaslon po koncu koraka: točnost, školjke in fraze za ponavljanje
function StepResult({
	missionId,
	stepId,
	stepLabel,
	attempt,
	unsaved,
	nextLabel,
	onNext,
	onReplay,
	onBack,
}: StepResultProps) {
	const { saveStep } = useProgress();
	const { status, savedResult, save, retry } = useStepSave(
		attempt,
		(stepAttempt, attemptId) =>
			saveStep(missionId, stepId, stepAttempt, attemptId),
	);

	useEffect(() => {
		if (!unsaved) void save();
	}, [save, unsaved]);

	const percent = Math.round(attempt.accuracy * 100);
	const correct = Math.round(attempt.accuracy * attempt.items);
	const reviewPhrases = attempt.reviewPhraseIds
		.map((id) => phrasesById.get(id)?.en)
		.filter(Boolean);

	return (
		<main className="task">
			<section className="step-result" aria-live="polite">
				<p className="step-result__eyebrow">{stepLabel}</p>
				<h1 className="step-result__title">Korak opravljen</h1>
				<p className="step-result__accuracy">{percent} %</p>
				<p className="step-result__score">
					Pravilno v prvem poskusu: {correct} / {attempt.items}
				</p>

				<div className="step-result__chips">
					{savedResult && (
						<span className="step-result__chip">
							<RewardIcon kind="shell" />+
							{plural(savedResult.shellsGained, [
								"školjka",
								"školjki",
								"školjke",
								"školjk",
							])}
						</span>
					)}
					{reviewPhrases.length > 0 && (
						<span className="step-result__chip step-result__chip--review">
							{plural(reviewPhrases.length, [
								"fraza",
								"frazi",
								"fraze",
								"fraz",
							])}{" "}
							v ponavljanje
						</span>
					)}
				</div>

				{reviewPhrases.length > 0 && (
					<ul className="step-result__review">
						{reviewPhrases.map((phrase) => (
							<li key={phrase}>{phrase}</li>
						))}
					</ul>
				)}

				{savedResult?.newlyCompleted && (
					<p className="step-result__complete">
						Misija opravljena! Naslednja misija je odklenjena.
					</p>
				)}

				<div className="step-result__tobi">
					<Tobi
						mood={percent >= 70 ? "cheer" : "encourage"}
						size={40}
					/>
					<span>{message(attempt.accuracy)}</span>
				</div>

				{unsaved && <p className="step-result__status">{unsaved}</p>}
				{status === "saving" && (
					<p className="step-result__status" role="status">
						Shranjevanje rezultata…
					</p>
				)}
				{status === "error" && (
					<div className="step-result__status">
						<p className="auth-error" role="alert">
							Rezultata ni bilo mogoče shraniti.
						</p>
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={() => void retry()}
						>
							Poskusi znova
						</button>
					</div>
				)}

				<div className="task-actions">
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						disabled={status === "saving"}
						onClick={onNext}
					>
						{nextLabel
							? `Naslednji korak: ${nextLabel}`
							: "Nazaj na misije"}
					</button>
					<div className="task-actions task-actions--split">
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={onReplay}
						>
							Ponovi korak
						</button>
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={onBack}
						>
							Na misijo
						</button>
					</div>
				</div>
			</section>
		</main>
	);
}

export default StepResult;
