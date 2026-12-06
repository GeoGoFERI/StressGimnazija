import type { Recording } from "../../models/listening";

export const mediaPodcast: Recording = {
	id: "media-podcast",
	title: "Signal and Noise: Why does my feed know me so well?",
	formatSl: "Podkast",
	accentLabelSl: "britanski in ameriški naglas",
	speakers: {
		hannah: {
			displayName: "Hannah",
			roleSl: "voditeljica podkasta",
			accentSl: "britanski naglas",
			voiceId: "Xb7hH8MSUJpSbSDYk0k2",
		},
		marcus: {
			displayName: "Marcus",
			roleSl: "voditelj podkasta",
			accentSl: "ameriški naglas",
			voiceId: "iP95p4xoKVk53GoZ742B",
		},
	},
	lines: [
		{
			speaker: "hannah",
			text: "Hi, and welcome back to Signal and Noise. I'm Hannah.",
		},
		{
			speaker: "marcus",
			text: "And I'm Marcus. So, Hannah, before we started recording, you told me something kind of embarrassing.",
		},
		{
			speaker: "hannah",
			text: "I did, yeah. I watched one video about sourdough bread. Just one. And now my whole feed is, um, basically bakeries.",
		},
		{
			speaker: "marcus",
			text: "Classic. That's the algorithm doing exactly what it was built to do. You watched to the end, so it thinks, okay, she loves bread.",
		},
		{
			speaker: "hannah",
			text: "But I don't! Well, I mean, I like eating it. I just don't want three hundred videos about it.",
		},
		{
			speaker: "marcus",
			text: "Right, and that's the thing. These systems measure attention, not happiness. If you stop scrolling, that counts as a yes.",
		},
		{
			speaker: "hannah",
			text: "Which is a bit worrying when it's not bread but, say, news. I read a survey, sorry, a report, not a survey, saying lots of teenagers get most of their news from short videos.",
		},
		{
			speaker: "marcus",
			text: "Honestly? I don't think that's automatically bad. Short videos can be really good at explaining things. The problem is when you only ever see one side.",
		},
		{
			speaker: "hannah",
			text: "So what do you actually do about it? Personally, I mean.",
		},
		{
			speaker: "marcus",
			text: "Two things. I search for stuff on purpose instead of waiting for it to show up. And once a month I go through who I follow and, you know, clear it out.",
		},
		{
			speaker: "hannah",
			text: "I like that. Mine's simpler. If a post makes me furious in the first three seconds, I don't share it. I wait an hour.",
		},
		{
			speaker: "marcus",
			text: "The one-hour rule. I might steal that.",
		},
		{
			speaker: "hannah",
			text: "Go ahead. Right, after the break we're talking to a listener who spent a whole week with no recommendations at all.",
		},
	],
};
