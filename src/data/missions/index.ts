import type { Mission } from "../../models/mission";
import type { Phrase } from "../../models/phrase";

import { mediaMission } from "./media";

const allMissions: Mission[] = [mediaMission];

// Vrstni red določa `order`, ne vrstni red v zgornjem seznamu
export const missions: Mission[] = [...allMissions].sort(
	(a, b) => a.order - b.order,
);

export const missionsById = new Map<string, Mission>(
	missions.map((mission) => [mission.id, mission]),
);

export const allPhrases: Phrase[] = missions.flatMap(
	(mission) => mission.phrases,
);

export const phrasesById = new Map<string, Phrase>(
	allPhrases.map((phrase) => [phrase.id, phrase]),
);

// Misija, ki ji pripada fraza
export const missionIdByPhraseId = new Map<string, string>(
	missions.flatMap((mission) =>
		mission.phrases.map((phrase) => [phrase.id, mission.id] as const),
	),
);
