import type { Recording } from "../../models/listening";

import { mediaPodcast } from "./media-podcast";

export const recordings: Recording[] = [mediaPodcast];

export const recordingsById = new Map<string, Recording>(
	recordings.map((recording) => [recording.id, recording]),
);
