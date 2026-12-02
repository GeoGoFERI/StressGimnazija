import type { Recording } from "../../models/listening";

import { healthRadio } from "./health-radio";
import { mediaPodcast } from "./media-podcast";

export const recordings: Recording[] = [healthRadio, mediaPodcast];

export const recordingsById = new Map<string, Recording>(
	recordings.map((recording) => [recording.id, recording]),
);
