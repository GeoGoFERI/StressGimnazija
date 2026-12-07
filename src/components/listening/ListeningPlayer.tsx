import { useEffect, useMemo } from "react";
import { useListeningPlayer } from "../../hooks/useListeningPlayer";
import type { Recording } from "../../models/listening";
import "./ListeningPlayer.css";

export type ListeningMode = "matura" | "vaja";
export const MATURA_PLAYS = 2;
const BAR_COUNT = 44;

function formatTime(seconds: number): string {
	const whole = Math.max(0, Math.round(seconds));
	return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

// Statični »valovni« stolpci, določeni z id-jem posnetka
function seededBars(id: string): number[] {
	let seed =
		[...id].reduce(
			(sum, char) => (sum * 31 + char.charCodeAt(0)) % 2147483647,
			7,
		) || 7;
	return Array.from({ length: BAR_COUNT }, () => {
		seed = (seed * 16807) % 2147483647;
		return 20 + (seed % 80);
	});
}

interface ListeningPlayerProps {
	recording: Recording;
	mode: ListeningMode;
	slow: boolean;
	onModeChange?: (mode: ListeningMode) => void;
	onSlowChange?: (slow: boolean) => void;
	// sporoči, ali so posnetki na voljo
	onStatus?: (available: boolean) => void;
}

function PlayIcon({ playing }: { playing: boolean }) {
	return playing ? (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
		>
			<rect x="6" y="5" width="4" height="14" rx="1" />
			<rect x="14" y="5" width="4" height="14" rx="1" />
		</svg>
	) : (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
		>
			<path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z" />
		</svg>
	);
}

// Predvajalnik posnetka (zaslon 8 v osnutku)
function ListeningPlayer({
	recording,
	mode,
	slow,
	onModeChange,
	onSlowChange,
	onStatus,
}: ListeningPlayerProps) {
	const { status, playing, active, plays, toggle, total, position } =
		useListeningPlayer(recording, mode === "vaja" && slow ? 0.9 : 1);
	useEffect(() => {
		if (status !== "loading") onStatus?.(status === "ready");
	}, [onStatus, status]);
	const bars = useMemo(() => seededBars(recording.id), [recording.id]);
	const limitReached = mode === "matura" && plays >= MATURA_PLAYS && !active;
	const progress = total > 0 ? position / total : 0;
	const speakers = Object.values(recording.speakers);

	return (
		<>
			<section className="player" aria-label="Predvajalnik">
				<p className="player__format">
					{recording.formatSl}
					{status === "ready" && ` · ${formatTime(total)}`}
				</p>
				<h2 className="player__title" lang="en">
					{recording.title}
				</h2>
				{status === "missing" ? (
					<p className="player__missing" role="status">
						Posnetek še ni ustvarjen. Spodaj je prepis, ki ga lahko
						prebereš namesto poslušanja.
					</p>
				) : (
					<>
						<div className="player__bars" aria-hidden="true">
							{bars.map((height, index) => (
								<span
									key={index}
									className={
										index / BAR_COUNT < progress
											? "player__bar player__bar--done"
											: "player__bar"
									}
									style={{ height: `${height}%` }}
								/>
							))}
						</div>
						<div className="player__controls">
							<button
								type="button"
								className="player__play"
								aria-label={playing ? "Premor" : "Predvajaj"}
								disabled={status !== "ready" || limitReached}
								onClick={toggle}
							>
								<PlayIcon playing={playing} />
							</button>
							<span className="player__time" aria-live="off">
								{status === "loading"
									? "nalaganje …"
									: `${formatTime(position)} / ${formatTime(total)}`}
							</span>
							{onModeChange ? (
								<button
									type="button"
									className="player__mode"
									data-ui-sound
									disabled={plays > 0}
									title={
										plays > 0
											? "Način lahko spremeniš pred prvim predvajanjem."
											: undefined
									}
									onClick={() =>
										onModeChange(
											mode === "matura"
												? "vaja"
												: "matura",
										)
									}
								>
									{mode === "matura"
										? "Matura način"
										: "Vaja"}
								</button>
							) : (
								<span className="player__mode">
									{mode === "matura"
										? "Matura način"
										: "Vaja"}
								</span>
							)}
						</div>
					</>
				)}
			</section>

			<section className="speakers">
				<h2>{speakers.length === 2 ? "Govorca" : "Govorci"}</h2>
				<ul>
					{speakers.map((speaker, index) => (
						<li key={speaker.displayName}>
							<span
								className={`speakers__avatar speakers__avatar--${index % 2}`}
								aria-hidden="true"
							>
								{
									speaker.displayName.replace(
										/^(Dr|Mr|Ms) /,
										"",
									)[0]
								}
							</span>
							<div>
								<b>
									{speaker.displayName}, {speaker.roleSl}
								</b>
								<span>
									{speaker.accentSl}
									{speaker.voiceAccentSl &&
										` (glas v posnetku: ${speaker.voiceAccentSl} naglas)`}
								</span>
							</div>
						</li>
					))}
				</ul>
				<p className="speakers__note">
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						aria-hidden="true"
					>
						<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2" />
					</svg>
					<span>
						{recording.noise === "cafe"
							? "Posneto s hrupom kavarne v ozadju · "
							: ""}
						{mode === "matura"
							? `predvajanj: ${Math.min(plays, MATURA_PLAYS)} od ${MATURA_PLAYS}`
							: `predvajanj: ${plays} · brez omejitve`}
					</span>
				</p>
				{mode === "vaja" && onSlowChange && status === "ready" && (
					<label className="speakers__slow">
						<input
							type="checkbox"
							checked={slow}
							onChange={(event) =>
								onSlowChange(event.target.checked)
							}
						/>
						Počasneje (0,9×)
					</label>
				)}
			</section>
		</>
	);
}

export default ListeningPlayer;
