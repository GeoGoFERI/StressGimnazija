// Slike: OpenMoji (https://openmoji.org), CC BY-SA 4.0
import owl from "../assets/avatars/owl.svg";
import dog from "../assets/avatars/dog.svg";
import cat from "../assets/avatars/cat.svg";
import fox from "../assets/avatars/fox.svg";
import panda from "../assets/avatars/panda.svg";
import frog from "../assets/avatars/frog.svg";
import lion from "../assets/avatars/lion.svg";
import rabbit from "../assets/avatars/rabbit.svg";
import chick from "../assets/avatars/chick.svg";
import koala from "../assets/avatars/koala.svg";
import otter from "../assets/avatars/otter.svg";
import bat from "../assets/avatars/bat.svg";
import parrot from "../assets/avatars/parrot.svg";
import jellyfish from "../assets/avatars/jellyfish.svg";
import peacock from "../assets/avatars/peacock.svg";
import orca from "../assets/avatars/orca.svg";
import trex from "../assets/avatars/trex.svg";
import dragon from "../assets/avatars/dragon.svg";
import unicorn from "../assets/avatars/unicorn.svg";

export interface Avatar {
	id: string;
	name: string;
	image: string;
	requiredMissions: number; // število zaključenih misij (0–12)
}

export const AVATARS: Avatar[] = [
	{ id: "owl", name: "Owl", image: owl, requiredMissions: 0 },
	{ id: "dog", name: "Dog", image: dog, requiredMissions: 0 },
	{ id: "cat", name: "Cat", image: cat, requiredMissions: 0 },
	{ id: "rabbit", name: "Rabbit", image: rabbit, requiredMissions: 0 },
	{ id: "frog", name: "Frog", image: frog, requiredMissions: 1 },
	{ id: "fox", name: "Fox", image: fox, requiredMissions: 1 },
	{ id: "panda", name: "Panda", image: panda, requiredMissions: 2 },
	{ id: "lion", name: "Lion", image: lion, requiredMissions: 2 },
	{ id: "chick", name: "Chick", image: chick, requiredMissions: 3 },
	{ id: "koala", name: "Koala", image: koala, requiredMissions: 3 },
	{ id: "otter", name: "Otter", image: otter, requiredMissions: 4 },
	{ id: "bat", name: "Bat", image: bat, requiredMissions: 5 },
	{ id: "parrot", name: "Parrot", image: parrot, requiredMissions: 6 },
	{
		id: "jellyfish",
		name: "Jellyfish",
		image: jellyfish,
		requiredMissions: 7,
	},
	{ id: "peacock", name: "Peacock", image: peacock, requiredMissions: 8 },
	{ id: "orca", name: "Orca", image: orca, requiredMissions: 9 },
	{ id: "trex", name: "T-rex", image: trex, requiredMissions: 10 },
	{ id: "dragon", name: "Dragon", image: dragon, requiredMissions: 11 },
	{ id: "unicorn", name: "Unicorn", image: unicorn, requiredMissions: 12 },
];

export function isAvatarUnlocked(
	avatar: Avatar,
	completedMissions: number,
): boolean {
	return completedMissions >= avatar.requiredMissions;
}

export function getMissingMissions(
	avatar: Avatar,
	completedMissions: number,
): number {
	return Math.max(0, avatar.requiredMissions - completedMissions);
}

// Poišče avatar po id-ju. Če ga ni, vrne sovo.
export function getAvatar(id: string): Avatar {
	return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}
