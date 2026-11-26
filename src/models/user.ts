import type { MissionProgress, ReviewEntry, Streak } from "./progress";

// Shranjeno v users/{uid}
export interface UserProfile {
	firstName: string;
	lastName: string;
	displayName: string;
	avatar: string; // id iz AVATARS
}

// Trgovina, tudi shranjeno v users/{uid}
export interface ShopState {
	shells: number; // školjke za nakupe
	ownedItems: string[]; // id-ji kupljenih tem, okvirjev in oblačil
	activeTheme: string;
	activeFrame: string;
	activeOutfit: string; // Tobijevo oblačilo
}

export interface User extends UserProfile, ShopState {
	id: string;
	email: string;
	streak: Streak;
	missionProgress: Record<string, MissionProgress>;
	review: Record<string, ReviewEntry>;
}

// Število zaključenih misij (completedAt je nastavljen enkrat, ob zaključku)
export function getCompletedMissionCount(
	user: Pick<User, "missionProgress">,
): number {
	return Object.values(user.missionProgress).filter(
		(progress) => progress.completedAt !== undefined,
	).length;
}
