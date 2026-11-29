import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import Tobi from "../../components/mascot/Tobi";
import { UNLOCK_ALL } from "../../config";
import { BAND_LABELS } from "../../data/labels";
import { missions } from "../../data/missions";
import {
	getMissionMinutes,
	getMissionProgression,
	getNextStep,
	type MissionStatus,
} from "../../game/mastery";
import type { MissionProgress } from "../../models/progress";
import { BANDS } from "../../models/strand";
import "./MissionMap.css";

interface MissionMapProps {
	progress: Record<string, MissionProgress>;
	displayName?: string;
	// stranski stolpec (niz, fraza tedna …)
	aside?: ReactNode;
}

const STATUS_LABELS: Record<MissionStatus, string> = {
	done: "Opravljeno",
	current: "Odklenjeno",
	locked: "Zaklenjeno",
};

// Zemljevid misij, razvrščenih po ravneh B1 → B2 → C1
function MissionMap({ progress, displayName, aside }: MissionMapProps) {
	const navigate = useNavigate();
	const progression = getMissionProgression(missions, progress, UNLOCK_ALL);
	const doneCount = progression.filter(
		(entry) => entry.status === "done",
	).length;
	// Naslednja misija: prva odklenjena, ki še ni opravljena
	const next = progression.find(
		(entry) => entry.status === "current",
	)?.mission;
	const nextStep = next ? getNextStep(next, progress[next.id]) : null;

	return (
		<div className="mission-map">
			<main className="mission-map__main">
				<header className="mission-map__intro">
					<h1>{displayName ? `Živijo, ${displayName}` : "Misije"}</h1>
					<p>
						Opravljenih misij: {doneCount} / {missions.length}
					</p>
				</header>

				{next && (
					<section
						className="next-mission"
						aria-labelledby="next-mission-title"
					>
						<p className="next-mission__eyebrow">
							{progress[next.id]
								? "Nadaljuj misijo"
								: "Naslednja misija"}{" "}
							· {next.themeSl}
						</p>
						<h2
							id="next-mission-title"
							className="next-mission__title"
							lang="en"
						>
							{next.title}
						</h2>
						<p className="next-mission__meta">
							<span
								className={`band-chip band-chip--${next.band}`}
							>
								{next.band}
							</span>
							<span>~{getMissionMinutes(next)} min</span>
						</p>
						<button
							type="button"
							className="next-mission__button"
							data-ui-sound
							onClick={() => navigate(`/misija/${next.id}`)}
						>
							{nextStep
								? `Nadaljuj: ${nextStep.labelSl}`
								: "Odpri misijo"}
						</button>
					</section>
				)}

				{BANDS.map((band) => {
					const entries = progression.filter(
						(entry) => entry.mission.band === band,
					);
					if (entries.length === 0) return null;
					return (
						<section
							key={band}
							className="mission-band"
							aria-labelledby={`band-${band}`}
						>
							<h2
								id={`band-${band}`}
								className="mission-band__title"
							>
								<span
									className={`band-chip band-chip--${band}`}
								>
									{band}
								</span>
								{BAND_LABELS[band]}
							</h2>
							<ol className="mission-band__list">
								{entries.map(({ mission, status }) => {
									const steps = mission.steps.filter(
										(step) => !step.optional,
									);
									const done = steps.filter(
										(step) =>
											progress[mission.id]?.steps[
												step.id
											],
									).length;
									return (
										<li key={mission.id}>
											<button
												type="button"
												className={`mission-row mission-row--${status}`}
												disabled={status === "locked"}
												data-ui-sound
												onClick={() =>
													navigate(
														`/misija/${mission.id}`,
													)
												}
											>
												<img
													src={mission.icon}
													alt=""
													width={40}
													height={40}
												/>
												<span className="mission-row__text">
													<span
														className="mission-row__title"
														lang="en"
													>
														{mission.order}.{" "}
														{mission.title}
													</span>
													<span className="mission-row__theme">
														{mission.themeSl}
													</span>
												</span>
												<span className="mission-row__status">
													{status === "locked" ? (
														<>
															<svg
																width="18"
																height="18"
																viewBox="0 0 24 24"
																fill="none"
																stroke="currentColor"
																strokeWidth="2"
																strokeLinecap="round"
																strokeLinejoin="round"
																aria-hidden="true"
															>
																<rect
																	x="5"
																	y="11"
																	width="14"
																	height="10"
																	rx="2"
																/>
																<path d="M8 11V7a4 4 0 0 1 8 0v4" />
															</svg>
															<span className="sr-only">
																{
																	STATUS_LABELS.locked
																}
															</span>
														</>
													) : status === "done" ? (
														<>
															<span aria-hidden="true">
																✓{" "}
															</span>
															{STATUS_LABELS.done}
														</>
													) : (
														`${done}/${steps.length}`
													)}
												</span>
											</button>
										</li>
									);
								})}
							</ol>
						</section>
					);
				})}
			</main>

			<aside className="mission-map__aside">
				{!next && doneCount === missions.length && (
					<div className="mission-map__card mission-map__done">
						<Tobi mood="cheer" size={56} />
						<p>Vse misije so opravljene. Čas za matura vadbo!</p>
					</div>
				)}
				{aside}
			</aside>
		</div>
	);
}

export default MissionMap;
