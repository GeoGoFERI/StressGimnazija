export interface RecordingSpeaker {
	displayName: string;
	roleSl: string;
	accentSl: string;
	voiceId: string; // ElevenLabs id glasu, "" dokler ni izbran
}

export interface Recording {
	id: string;
	title: string;
	accentLabelSl: string;
	noise?: "cafe";
	speakers: Record<string, RecordingSpeaker>;
	lines: { speaker: string; text: string }[];
}
