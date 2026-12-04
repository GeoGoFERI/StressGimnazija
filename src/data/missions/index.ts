import type { Mission } from "../../models/mission";
import type { Phrase } from "../../models/phrase";

import { cultureMission } from "./culture";
import { freeTimeMission } from "./free-time";
import { friendsMission } from "./friends";
import { globalMission } from "./global";
import { healthMission } from "./health";
import { heritageMission } from "./heritage";
import { mediaMission } from "./media";
import { natureMission } from "./nature";
import { schoolWorkMission } from "./school-work";
import { scienceMission } from "./science";
import { societyMission } from "./society";
import { thenNowMission } from "./then-now";
import { youthMission } from "./youth";

const allMissions: Mission[] = [
	freeTimeMission,
	friendsMission,
	healthMission,
	youthMission,
	societyMission,
	natureMission,
	thenNowMission,
	mediaMission,
	schoolWorkMission,
	cultureMission,
	scienceMission,
	globalMission,
	heritageMission,
];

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
