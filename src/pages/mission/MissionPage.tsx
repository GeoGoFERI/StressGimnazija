import { useNavigate } from "react-router";
import Tobi from "../../components/mascot/Tobi";
import { BackIcon } from "../../components/task/TaskHeader";
import { UNLOCK_ALL } from "../../config";
import { describeStep } from "../../data/labels";
import { missions } from "../../data/missions";
import { getMissionMinutes, getStepStatuses } from "../../game/mastery";
import type { Mission } from "../../models/mission";
import type { MissionProgress } from "../../models/progress";
import "./MissionPage.css";

interface MissionPageProps {
	mission: Mission;
	progress?: MissionProgress;
	bonus?: { scenarioId: string; label: string };
}

function CheckIcon() {
	return (
		<svg
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="#ffffff"
			strokeWidth="3"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M5 12l5 5 9-10" />
		</svg>
	);
}

// Prvi poudarjeni stavek iz članka, ko je branje opravljeno
function readingSnippet(mission: Mission): string | null {
	const reading = mission.steps.find(
		(step) => step.task.type === "reading",
	)?.task;
	if (reading?.type !== "reading") return null;
	const sentences = reading.text.replace(/\n\n/g, " ").split(/(?<=[.!?])\s+/);
	return sentences.find((sentence) => sentence.includes("**")) ?? null;
}

// Stran misije: sledilnik korakov (zaslon 1 v osnutku)
function MissionPage({ mission, progress, bonus }: MissionPageProps) {
	const navigate = useNavigate();
	const statuses = getStepStatuses(mission, progress, UNLOCK_ALL);
	const required = statuses.filter(({ step }) => !step.optional);
	const doneRequired = required.filter(
		({ status }) => status === "done",
	).length;
	const current = statuses.find(({ status }) => status === "current")?.step;
	const number = missions.findIndex((entry) => entry.id === mission.id) + 1;
	const percent = required.length
		? Math.round((doneRequired / required.length) * 100)
		: 0;
	const snippet = progress?.steps.beri ? readingSnippet(mission) : null;

	function open(stepId: string) {
		navigate(`/misija/${mission.id}/korak/${stepId}`);
	}

	return (
		<main className="mission">
			<div className="mission__top">
				<button
					type="button"
					className="task-header__back"
					aria-label="Nazaj na misije"
					data-ui-sound
					onClick={() => navigate("/")}
				>
					<BackIcon />
				</button>
				<p className="mission__count">
					Misija {number} od {missions.length}
				</p>
				<span className={`band-chip band-chip--${mission.band}`}>
					{mission.band}
				</span>
			</div>

			<header className="mission__hero">
				<p className="mission__theme">{mission.themeSl}</p>
				<h1 className="mission__title" lang="en">
					{mission.title}
				</h1>
				<div className="mission__progress">
					<div
						className="mission__bar"
						role="progressbar"
						aria-label="Opravljeni koraki"
						aria-valuemin={0}
						aria-valuemax={required.length}
						aria-valuenow={doneRequired}
					>
						<div style={{ width: `${percent}%` }} />
					</div>
					<span>
						{doneRequired}/{required.length} · ~
						{getMissionMinutes(mission)} min
					</span>
				</div>
			</header>

			<ol className="mission__steps">
				{statuses.map(({ step, status }, index) => {
					const result = progress?.steps[step.id];
					const locked = status === "locked";
					return (
						<li key={step.id}>
							<button
								type="button"
								className={`mission-step mission-step--${status}`}
								disabled={locked}
								data-ui-sound
								onClick={() => open(step.id)}
							>
								<span
									className="mission-step__dot"
									aria-hidden="true"
								>
									{status === "done" ? (
										<CheckIcon />
									) : (
										index + 1
									)}
								</span>
								<span className="mission-step__text">
									<span className="mission-step__label">
										{step.labelSl}
										{step.optional && (
											<span className="mission-step__optional">
												{" "}
												· neobvezno
											</span>
										)}
									</span>
									<span className="mission-step__description">
										{describeStep(step)}
									</span>
								</span>
								<span className="mission-step__meta">
									{status === "done" && result
										? `${Math.round(result.accuracy * 100)} %`
										: status === "current"
											? "Zdaj"
											: `${step.minutes} min`}
									<span className="sr-only">
										{status === "done"
											? " opravljeno"
											: locked
												? " zaklenjeno"
												: ""}
									</span>
								</span>
							</button>
						</li>
					);
				})}
			</ol>

			{bonus && (
				<button
					type="button"
					className="mission__bonus"
					data-ui-sound
					onClick={() => navigate(`/klepet/${bonus.scenarioId}`)}
				>
					<span className="mission__bonus-tag">Bonus: pogovor</span>
					{bonus.label}
				</button>
			)}

			{snippet && (
				<section className="mission__snippet">
					<h2>Iz članka, ki si ga prebral(a)</h2>
					<p lang="en">
						{snippet
							.split(/\*\*([^*]+)\*\*/g)
							.map((part, index) =>
								index % 2 === 1 ? (
									<mark key={index}>{part}</mark>
								) : (
									part
								),
							)}
					</p>
				</section>
			)}

			<div className="mission__footer">
				<Tobi mood={current ? "encourage" : "cheer"} size={44} />
				{current ? (
					<button
						type="button"
						className="task-primary mission__continue"
						data-ui-sound
						onClick={() => open(current.id)}
					>
						Nadaljuj: {current.labelSl}
					</button>
				) : (
					<button
						type="button"
						className="task-primary mission__continue"
						data-ui-sound
						onClick={() => navigate("/")}
					>
						Misija opravljena · Nazaj na misije
					</button>
				)}
			</div>
		</main>
	);
}

export default MissionPage;
