import type { Recording } from "../../models/listening";

export const gapYear: Recording = {
	id: "gap-year",
	title: "Careers Corner: Chloe's gap year",
	formatSl: "Intervju",
	accentLabelSl: "avstralski in britanski naglas",
	speakers: {
		hughes: {
			displayName: "Mr Hughes",
			roleSl: "karierni svetovalec",
			accentSl: "britanski naglas",
			voiceId: "onwK4e9ZLuTAKqWW03F9",
		},
		chloe: {
			displayName: "Chloe",
			roleSl: "študentka",
			accentSl: "avstralski naglas",
			voiceId: "cgSgspJ2msm6clMCkdW9",
			voiceAccentSl: "ameriški",
		},
	},
	lines: [
		{
			speaker: "hughes",
			text: "Good afternoon, everyone. I'm Mr Hughes, the careers adviser, and today I'm talking to Chloe, who came back from her gap year last month. Chloe, welcome.",
		},
		{
			speaker: "chloe",
			text: "Thanks for having me.",
		},
		{
			speaker: "hughes",
			text: "So, first question. Why did you decide to take a year off?",
		},
		{
			speaker: "chloe",
			text: "Honestly, I was exhausted after my final exams. And I had no idea what to study. I'd applied for law because my parents are lawyers, but I wasn't sure it was really me.",
		},
		{
			speaker: "hughes",
			text: "How did your parents react?",
		},
		{
			speaker: "chloe",
			text: "Mum was worried at first. Dad just said one year is nothing in a whole life. They came round eventually.",
		},
		{
			speaker: "hughes",
			text: "And what did you actually do?",
		},
		{
			speaker: "chloe",
			text: "For the first six months I worked in a café back home in Brisbane, to save money. Then I volunteered at a marine research centre for three months. Counting turtles, mostly.",
		},
		{
			speaker: "hughes",
			text: "Turtles! And did that help you decide?",
		},
		{
			speaker: "chloe",
			text: "Totally. I realised I love being outdoors and working with data, which, I mean, I never expected. So I've applied for environmental science instead of law.",
		},
		{
			speaker: "hughes",
			text: "That's quite a change. Were there any downsides?",
		},
		{
			speaker: "chloe",
			text: "Yeah, a few. My friends all started uni without me, so I felt a bit left out. And getting back into studying is harder than I thought. Last week I had to read forty pages and I kept falling asleep.",
		},
		{
			speaker: "hughes",
			text: "That's very common, actually. I usually tell students to keep one small study habit during a gap year, even just reading in English for twenty minutes a day.",
		},
		{
			speaker: "chloe",
			text: "I wish someone had told me that!",
		},
		{
			speaker: "hughes",
			text: "Well, now you know. Final question: would you recommend it?",
		},
		{
			speaker: "chloe",
			text: "Yes, but only with a plan. Don't just stay at home and sleep.",
		},
	],
};
