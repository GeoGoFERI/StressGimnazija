export interface RecordingSpeaker {
	displayName: string;
	roleSl: string;
	accentSl: string;
	voiceId: string; // ElevenLabs id glasu, "" dokler ni izbran
	// naglas uporabljenega glasu, če se razlikuje od naglasa lika
	voiceAccentSl?: string;
}

export interface Recording {
	id: string;
	title: string;
	formatSl: string; // npr. "Podkast", "Radijska razprava"
	accentLabelSl: string;
	noise?: "cafe";
	speakers: Record<string, RecordingSpeaker>;
	lines: { speaker: string; text: string }[];
}
