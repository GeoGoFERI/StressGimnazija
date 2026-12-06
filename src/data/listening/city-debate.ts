import type { Recording } from "../../models/listening";

export const cityDebate: Recording = {
	id: "city-debate",
	title: "Street Talk: Car-free Saturdays",
	formatSl: "Radijska ulična razprava",
	accentLabelSl: "irski in nemški naglas",
	noise: "cafe",
	speakers: {
		siobhan: {
			displayName: "Siobhán",
			roleSl: "voditeljica radijske oddaje",
			accentSl: "irski naglas",
			voiceId: "Xb7hH8MSUJpSbSDYk0k2",
			voiceAccentSl: "britanski",
		},
		jonas: {
			displayName: "Jonas",
			roleSl: "lastnik kavarne",
			accentSl: "nemški govorec angleščine (ni rojeni govorec)",
			voiceId: "JBFqnCBsd6RMkjVDRZzb",
			voiceAccentSl: "britanski",
		},
	},
	lines: [
		{
			speaker: "siobhan",
			text: "Hello and welcome to Street Talk. I'm Siobhán, and I'm standing outside a little café in the old town, where from next month cars won't be allowed on Saturdays. Jonas, you run this café. How do you feel about the plan?",
		},
		{
			speaker: "jonas",
			text: "Honestly? At the beginning I was very angry. I have had this café for twelve years, no, thirteen now, and many of my customers come by car, especially older people.",
		},
		{
			speaker: "siobhan",
			text: "So you're against it.",
		},
		{
			speaker: "jonas",
			text: "Well, not completely. Last summer the city closed the street for one weekend, for a festival. And you know what? I sold more coffee than ever. People walked slowly, they sat outside, they stayed longer.",
		},
		{
			speaker: "siobhan",
			text: "But a festival isn't a normal Saturday, is it?",
		},
		{
			speaker: "jonas",
			text: "No, that's true. So I say, okay, let's try it, but the city must do its part. The bus must come more often, and there must be places for people who cannot walk far.",
		},
		{
			speaker: "siobhan",
			text: "Some residents told me they're worried about deliveries.",
		},
		{
			speaker: "jonas",
			text: "Yes, me too. My milk and bread arrive at seven in the morning, so if deliveries are allowed until ten, it's fine for me. For the restaurant next door, maybe not. They get fresh fish later.",
		},
		{
			speaker: "siobhan",
			text: "Has the council asked businesses like yours for their opinion?",
		},
		{
			speaker: "jonas",
			text: "Yes, there will be a survey after six months. And I will fill it in, believe me.",
		},
		{
			speaker: "siobhan",
			text: "And what would you say to people who think one car-free day won't change anything?",
		},
		{
			speaker: "jonas",
			text: "Maybe it is small. But my daughter rides her bike to school now, because she says the streets feel safer. For me, that is already something.",
		},
		{
			speaker: "siobhan",
			text: "Jonas, thank you. Back to the studio.",
		},
	],
};
