import { useCallback, useEffect, useRef, useState } from "react";
import type { Recording } from "../models/listening";

const GAP_MS = 350;
const AMBIENCE_VOLUME = 0.12;

export type PlayerStatus = "loading" | "ready" | "missing";

export function lineUrl(recordingId: string, index: number): string {
	return `${import.meta.env.BASE_URL}audio/listening/${recordingId}/${String(index + 1).padStart(2, "0")}.mp3`;
}

// Predvajalnik replik v zaporedju (350 ms premora) z ozadjem kavarne
export function useListeningPlayer(recording: Recording, rate: number) {
	const [status, setStatus] = useState<PlayerStatus>("loading");
	const [durations, setDurations] = useState<number[]>([]);
	const [playing, setPlaying] = useState(false);
	const [lineIndex, setLineIndex] = useState(0);
	const [lineTime, setLineTime] = useState(0);
	const [plays, setPlays] = useState(0);
	// predvajanje je začeto (tudi med premorom), dokler ne pride do konca
	const [active, setActive] = useState(false);
	const audioRef = useRef<HTMLAudioElement | null>(null);
	const ambienceRef = useRef<HTMLAudioElement | null>(null);
	const gapTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
		undefined,
	);
	const rateRef = useRef(rate);
	// naslednja replika; ref prepreči, da bi se funkcija klicala sama pred deklaracijo
	const nextLineRef = useRef<(index: number) => void>(() => undefined);

	useEffect(() => {
		rateRef.current = rate;
		if (audioRef.current) audioRef.current.playbackRate = rate;
	}, [rate]);

	// Preveri, ali posnetki obstajajo, in preberi njihove dolžine
	useEffect(() => {
		let cancelled = false;
		const probes = recording.lines.map(
			(_, index) =>
				new Promise<number>((resolve, reject) => {
					const audio = new Audio();
					audio.preload = "metadata";
					audio.addEventListener("loadedmetadata", () =>
						resolve(audio.duration),
					);
					audio.addEventListener("error", () =>
						reject(new Error("missing")),
					);
					audio.src = lineUrl(recording.id, index);
				}),
		);
		Promise.all(probes).then(
			(values) => {
				if (cancelled) return;
				setDurations(values);
				setStatus("ready");
			},
			() => {
				if (!cancelled) setStatus("missing");
			},
		);
		return () => {
			cancelled = true;
		};
	}, [recording]);

	const stopAmbience = useCallback(() => ambienceRef.current?.pause(), []);

	const startAmbience = useCallback(() => {
		if (!recording.noise) return;
		if (!ambienceRef.current) {
			const ambience = new Audio(
				`${import.meta.env.BASE_URL}audio/ambience/${recording.noise}.wav`,
			);
			ambience.loop = true;
			ambience.volume = AMBIENCE_VOLUME;
			ambienceRef.current = ambience;
		}
		void ambienceRef.current.play().catch(() => undefined);
	}, [recording.noise]);

	const playLine = useCallback(
		(index: number, from = 0) => {
			clearTimeout(gapTimer.current);
			audioRef.current?.pause();
			if (index >= recording.lines.length) {
				audioRef.current = null;
				setPlaying(false);
				setActive(false);
				setLineIndex(0);
				setLineTime(0);
				stopAmbience();
				return;
			}
			const audio = new Audio(lineUrl(recording.id, index));
			audio.playbackRate = rateRef.current;
			audio.currentTime = from;
			audioRef.current = audio;
			setLineIndex(index);
			audio.addEventListener("timeupdate", () => {
				if (audioRef.current === audio) setLineTime(audio.currentTime);
			});
			audio.addEventListener("ended", () => {
				if (audioRef.current !== audio) return;
				setLineTime(0);
				gapTimer.current = setTimeout(
					() => nextLineRef.current(index + 1),
					GAP_MS,
				);
			});
			void audio.play().catch(() => setPlaying(false));
		},
		[recording, stopAmbience],
	);

	useEffect(() => {
		nextLineRef.current = playLine;
	}, [playLine]);

	const toggle = useCallback(() => {
		if (status !== "ready") return;
		if (playing) {
			clearTimeout(gapTimer.current);
			audioRef.current?.pause();
			stopAmbience();
			setPlaying(false);
			return;
		}
		setPlaying(true);
		startAmbience();
		if (active && audioRef.current) {
			audioRef.current.playbackRate = rateRef.current;
			void audioRef.current.play().catch(() => setPlaying(false));
		} else if (active) {
			// premor med replikama: nadaljuj z naslednjo
			playLine(lineIndex + 1);
		} else {
			// novo predvajanje od začetka
			setPlays((count) => count + 1);
			setActive(true);
			playLine(0);
		}
	}, [
		active,
		lineIndex,
		playLine,
		playing,
		startAmbience,
		status,
		stopAmbience,
	]);

	useEffect(
		() => () => {
			clearTimeout(gapTimer.current);
			audioRef.current?.pause();
			ambienceRef.current?.pause();
		},
		[],
	);

	const total = durations.reduce((sum, value) => sum + value, 0);
	const elapsed =
		durations.slice(0, lineIndex).reduce((sum, value) => sum + value, 0) +
		lineTime;
	// Med predvajanji (konec ali premor na začetku) je pozicija 0
	const position = active ? Math.min(total, elapsed) : 0;

	return { status, playing, active, plays, toggle, total, position };
}

// Ali je prva replika posnetka na voljo (brez predvajanja)
export function probeRecording(recordingId: string): Promise<boolean> {
	return new Promise((resolve) => {
		const audio = new Audio();
		audio.preload = "metadata";
		audio.addEventListener("loadedmetadata", () => resolve(true));
		audio.addEventListener("error", () => resolve(false));
		audio.src = lineUrl(recordingId, 0);
	});
}
