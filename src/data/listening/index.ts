import type { Recording } from "../../models/listening";

import { cityDebate } from "./city-debate";
import { gapYear } from "./gap-year";
import { healthRadio } from "./health-radio";
import { mediaPodcast } from "./media-podcast";
import { yearAbroad } from "./year-abroad";

export const recordings: Recording[] = [
	healthRadio,
	cityDebate,
	mediaPodcast,
	gapYear,
	yearAbroad,
];

export const recordingsById = new Map<string, Recording>(
	recordings.map((recording) => [recording.id, recording]),
);
