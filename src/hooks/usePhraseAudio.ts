import { useCallback, useEffect, useRef, useState } from "react";
import type { Phrase } from "../models/phrase";

// Izgovorjava fraze: posnetek iz public/audio/phrase/<id>.mp3, če obstaja,
// sicer brskalnikov speechSynthesis z britansko angleščino.
export function usePhraseAudio() {
	const audioRef = useRef<HTMLAudioElement | null>(null);
	const [playingId, setPlayingId] = useState<string>();

	const stop = useCallback(() => {
		audioRef.current?.pause();
		audioRef.current = null;
		if ("speechSynthesis" in window) window.speechSynthesis.cancel();
		setPlayingId(undefined);
	}, []);

	const speak = useCallback((phrase: Phrase) => {
		if (!("speechSynthesis" in window)) {
			setPlayingId(undefined);
			return;
		}
		const utterance = new SpeechSynthesisUtterance(
			phrase.en.replace(/\(.*?\)/g, ""),
		);
		utterance.lang = "en-GB";
		utterance.rate = 0.9;
		utterance.onend = () => setPlayingId(undefined);
		utterance.onerror = () => setPlayingId(undefined);
		window.speechSynthesis.cancel();
		window.speechSynthesis.speak(utterance);
	}, []);

	const play = useCallback(
		(phrase: Phrase) => {
			stop();
			setPlayingId(phrase.id);
			const audio = new Audio(
				`${import.meta.env.BASE_URL}audio/phrase/${phrase.id}.mp3`,
			);
			audioRef.current = audio;
			audio.addEventListener("ended", () => {
				if (audioRef.current === audio) setPlayingId(undefined);
			});
			const fallback = () => {
				if (audioRef.current !== audio) return;
				audioRef.current = null;
				speak(phrase);
			};
			audio.addEventListener("error", fallback);
			void audio.play().catch(fallback);
		},
		[speak, stop],
	);

	useEffect(() => stop, [stop]);

	return { play, stop, playingId };
}
