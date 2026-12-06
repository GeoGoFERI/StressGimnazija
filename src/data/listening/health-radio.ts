import type { Recording } from "../../models/listening";

export const healthRadio: Recording = {
	id: "health-radio",
	title: "Morning Check-Up: Why are teenagers always tired?",
	formatSl: "Radijski intervju",
	accentLabelSl: "ameriški in indijski naglas",
	speakers: {
		dana: {
			displayName: "Dana",
			roleSl: "voditeljica oddaje",
			accentSl: "ameriški naglas",
			voiceId: "EXAVITQu4vr4xnSDxMaL",
		},
		priya: {
			displayName: "Dr Priya Nair",
			roleSl: "raziskovalka spanja",
			accentSl: "indijska angleščina",
			voiceId: "pFZP5JQG7iQjIQuC4Bku",
			voiceAccentSl: "britanski",
		},
	},
	lines: [
		{
			speaker: "dana",
			text: "Good morning, you're listening to Morning Check-Up. I'm Dana, and with me in the studio is Dr Priya Nair, who studies sleep in young people. Welcome, Priya.",
		},
		{
			speaker: "priya",
			text: "Thank you, Dana. Lovely to be here.",
		},
		{
			speaker: "dana",
			text: "So, let's start with the big question. Are teenagers just lazy in the morning?",
		},
		{
			speaker: "priya",
			text: "No, not at all. Actually, it's biology. During the teenage years the body clock moves later, so most teens simply don't feel sleepy until, well, eleven or even midnight.",
		},
		{
			speaker: "dana",
			text: "Does that happen to adults too?",
		},
		{
			speaker: "priya",
			text: "Much less. The shift usually starts around puberty, and then, in your early twenties, the clock slowly moves back again.",
		},
		{
			speaker: "dana",
			text: "But school still starts at eight.",
		},
		{
			speaker: "priya",
			text: "Exactly, and that's the problem. If you fall asleep at midnight and get up at half past six, you're losing two hours every night. Over a week that's, er, almost a whole night's sleep.",
		},
		{
			speaker: "dana",
			text: "Wow. And phones make it worse, I guess?",
		},
		{
			speaker: "priya",
			text: "They can, yes. In our study we asked two hundred students to keep their phones out of the bedroom for two weeks. Most of them fell asleep about twenty minutes earlier.",
		},
		{
			speaker: "dana",
			text: "Only twenty minutes? That doesn't sound like much.",
		},
		{
			speaker: "priya",
			text: "I thought the same at first. But twenty minutes every night adds up. And the students said they felt calmer in the mornings, which, honestly, surprised me more than the numbers.",
		},
		{
			speaker: "dana",
			text: "So what's your advice for listeners who are, let's say, glued to their screens?",
		},
		{
			speaker: "priya",
			text: "Don't try to change everything at once. Start with one thing. Charge your phone in the kitchen. That's it.",
		},
		{
			speaker: "dana",
			text: "Simple. Dr Priya Nair, thank you so much.",
		},
	],
};
