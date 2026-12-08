import { useNavigate } from "react-router";
import { UNLOCK_ALL } from "../../config";
import { missions } from "../../data/missions";
import {
	findStepForStrand,
	getMaturaPrediction,
	getStrandLevels,
	getWeakestStrand,
} from "../../game/mastery";
import { MASTERED_BOX } from "../../game/review";
import {
	BANDS,
	bandRank,
	STRAND_LABELS,
	type Strand,
} from "../../models/strand";
import { getCompletedMissionCount, type User } from "../../models/user";
import { plural } from "../../utils/plural";
import Radar from "./Radar";
import "./ProgressPage.css";

// Tožilnik za gumb »Vadi …«
const STRAND_ACCUSATIVE: Record<Strand, string> = {
	sprejemanje: "sprejemanje",
	tvorjenje: "tvorjenje",
	interakcija: "interakcijo",
	posredovanje: "posredovanje",
	jezik: "jezik",
};

// Kratek nasvet za najšibkejše področje
const STRAND_TIPS: Record<Strand, string> = {
	sprejemanje:
		"Pri branju in poslušanju se ustavi pri podrobnostih in mnenjih govorcev.",
	tvorjenje:
		"Napiši besedilo in preberi povratno informacijo, nato ga popravi.",
	interakcija: "Vadi, kako isto sporočilo poveš prijatelju in ravnatelju.",
	posredovanje:
		"Pri povzemanju angleških besedil v slovenščino ohrani ključne podatke.",
	jezik: "Ponavljaj fraze in pazi na besedne družine.",
};

// Napredek: napoved mature, radar petih področij, najšibkejše področje
function ProgressPage({ user }: { user: User }) {
	const navigate = useNavigate();
	const levels = getStrandLevels(missions, user.missionProgress);
	const prediction = getMaturaPrediction(levels);
	const weakest = getWeakestStrand(levels);
	const practice = weakest
		? findStepForStrand(
				missions,
				user.missionProgress,
				weakest.strand,
				UNLOCK_ALL,
			)
		: null;
	const completed = getCompletedMissionCount(user);
	const mastered = Object.values(user.review).filter(
		(entry) => entry.box >= MASTERED_BOX,
	).length;
	const writings = Object.values(user.missionProgress).filter(
		(progress) => progress.steps.pisi,
	).length;

	const withData = levels.filter((level) => level.level !== null);
	const meanProgress = withData.length
		? withData.reduce((sum, level) => sum + level.progressToNext, 0) /
			withData.length
		: 0;
	const nextBand =
		prediction.band && prediction.band !== "C1"
			? BANDS[bandRank(prediction.band) + 1]
			: null;

	return (
		<main className="progress-page">
			<h1 className="progress-page__title">Tvoj napredek</h1>

			<section className="matura-card" aria-labelledby="matura-title">
				<p className="matura-card__band">{prediction.band ?? "–"}</p>
				<div className="matura-card__body">
					<h2 id="matura-title">Napoved mature</h2>
					{prediction.band ? (
						<>
							<div
								className="matura-card__bar"
								aria-hidden="true"
							>
								<div
									style={{
										width: `${Math.round((nextBand ? meanProgress : 1) * 100)}%`,
									}}
								/>
							</div>
							<p>
								{nextBand
									? `Cilj ${nextBand} · reši še misije višje ravni`
									: "Najvišja raven v aplikaciji"}
							</p>
						</>
					) : (
						<p>
							Za napoved reši še{" "}
							{plural(prediction.missing, [
								"misijo",
								"misiji",
								"misije",
								"misij",
							])}
							.
						</p>
					)}
				</div>
			</section>

			<section className="progress-card" aria-labelledby="radar-title">
				<h2 id="radar-title">Pet področij učnega načrta</h2>
				<Radar
					levels={levels}
					weakest={withData.length ? (weakest?.strand ?? null) : null}
				/>
				<ul className="progress-card__bars">
					{levels.map((level) => (
						<li key={level.strand}>
							<span>{STRAND_LABELS[level.strand]}</span>
							<span
								className="progress-card__track"
								aria-hidden="true"
							>
								<span
									style={{
										width: `${Math.round(level.progressToNext * 100)}%`,
									}}
								/>
							</span>
							<span className="progress-card__level">
								{level.level ?? "–"}
							</span>
						</li>
					))}
				</ul>
			</section>

			{weakest && (
				<section className="weakest-card">
					<p>
						<b>
							Najšibkejše:{" "}
							{STRAND_LABELS[weakest.strand].toLowerCase()}.
						</b>{" "}
						{STRAND_TIPS[weakest.strand]}
					</p>
					{practice ? (
						<button
							type="button"
							data-ui-sound
							onClick={() =>
								navigate(
									`/misija/${practice.mission.id}/korak/${practice.step.id}`,
								)
							}
						>
							Vadi {STRAND_ACCUSATIVE[weakest.strand]} ·{" "}
							{practice.step.minutes} min
						</button>
					) : (
						<p className="weakest-card__none">
							Vsi koraki s tem področjem v odklenjenih misijah so
							že opravljeni.
						</p>
					)}
				</section>
			)}

			<ul className="progress-tiles">
				<li>
					<b>{completed}</b>
					<span>
						{plural(completed, [
							"misija",
							"misiji",
							"misije",
							"misij",
						]).replace(/^\d+ /, "")}
					</span>
				</li>
				<li>
					<b>{mastered}</b>
					<span>usvojenih fraz</span>
				</li>
				<li>
					<b>{writings}</b>
					<span>spisov s povratno informacijo</span>
				</li>
			</ul>
			<p className="progress-page__disclaimer">
				Napoved je ocena iz vaj v aplikaciji, ne uradna ocena.
			</p>
		</main>
	);
}

export default ProgressPage;
