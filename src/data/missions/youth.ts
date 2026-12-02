import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const youthMission: Mission = {
	id: "youth",
	order: 4,
	band: "B1",
	themeSl: "Mladi in sodobni svet",
	title: "Growing up in a hurry",
	icon: openmoji("23F3"),
	phrases: [
		{
			id: "grow-up",
			en: "grow up",
			kind: "phrasal-verb",
			definition: "to change from a child into an adult",
			sl: "odrasti",
			example: "Kids today grow up surrounded by technology.",
		},
		{
			id: "look-up-to",
			en: "look up to (sb)",
			kind: "phrasal-verb",
			definition: "to admire and respect someone",
			sl: "zgledovati se po kom, občudovati koga",
			example: "Many young people look up to sports stars.",
			form: "look up to",
		},
		{
			id: "fit-in",
			en: "fit in",
			kind: "phrasal-verb",
			definition: "to feel accepted as part of a group",
			sl: "vklopiti se, biti sprejet v skupino",
			example: "When you change schools, it can take time to fit in.",
		},
		{
			id: "peer-pressure",
			en: "peer pressure",
			kind: "collocation",
			definition:
				"the influence that people of your age have on what you do",
			sl: "pritisk vrstnikov",
			example: "She bought the trainers mainly because of peer pressure.",
		},
		{
			id: "take-responsibility",
			en: "take responsibility (for sth)",
			kind: "collocation",
			definition: "to accept that something is your duty or your fault",
			sl: "prevzeti odgovornost (za kaj)",
			example:
				"At sixteen, I started to take responsibility for my own money.",
			form: "take responsibility",
		},
		{
			id: "part-time-job",
			en: "part-time job",
			kind: "collocation",
			definition: "a job you do for only some hours a week",
			sl: "delo s skrajšanim časom, študentsko delo",
			example: "He has a part-time job at a bakery on Saturdays.",
		},
		{
			id: "role-model",
			en: "role model",
			kind: "collocation",
			definition: "a person others admire and want to copy",
			sl: "vzornik, vzornica",
			example: "My older cousin has always been my role model.",
		},
		{
			id: "act-your-age",
			en: "act your age",
			kind: "idiom",
			definition: "to behave in a way that suits how old you are",
			sl: "obnašati se primerno svojim letom",
			example: "Mum keeps telling my little brother to act his age.",
			form: "act his age",
		},
		{
			id: "independent",
			en: "independent",
			kind: "word-family",
			definition: "able to do things without help from other people",
			sl: "samostojen, neodvisen",
			example: "Living away from home taught me to be more independent.",
			family: [
				{ word: "independence", pos: "samostalnik" },
				{ word: "independent", pos: "pridevnik" },
				{ word: "independently", pos: "prislov" },
				{ word: "dependent", pos: "nasprotje" },
			],
		},
	],
	steps: [
		{
			id: "beri",
			labelSl: "Beri",
			strand: "sprejemanje",
			minutes: 5,
			task: {
				type: "reading",
				id: "youth-reading",
				title: "Growing up in a hurry",
				text: [
					"Today's teenagers are often told that they **grow up** too fast. They have phones at ten, follow influencers at twelve and, by fifteen, many feel they should already know what they want to study. Is this true, or is every generation simply worried about the next one?",
					'Ana, 17, believes the pressure is real. "Online, everyone seems to have a perfect life and a clear plan," she says. "It\'s hard not to compare yourself." Psychologists say that this kind of comparison is a modern form of **peer pressure**. In the past, you mainly compared yourself with your classmates; now you compare yourself with thousands of strangers.',
					'But there is another side to the story. Many teenagers also **take responsibility** earlier than their parents did. Ana has a **part-time job** at a café, saves money for a trip and helps her grandmother with online banking. "I don\'t feel like a child," she laughs, "but I don\'t feel like an adult either."',
					"Experts agree that young people need time to try things, make mistakes and change their minds. Having a **role model** can help, as long as it is a real person and not a carefully edited video. In the end, growing up is not a race. There is no prize for arriving first.",
				].join("\n\n"),
				questions: [
					{
						id: "youth-r1",
						prompt: "The writer suggests that adults in every generation may worry about young people.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…or is every generation simply worried about the next one?«",
					},
					{
						id: "youth-r2",
						prompt: "Ana thinks the pressure on teenagers is exaggerated.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl: "»Ana believes the pressure is real.«",
					},
					{
						id: "youth-r3",
						prompt: "Psychologists see comparing yourself with people online as a type of peer pressure.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…this kind of comparison is a modern form of peer pressure.«",
					},
					{
						id: "youth-r4",
						prompt: "Ana plans to study psychology.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"O Aninih načrtih za študij besedilo ne govori.",
					},
					{
						id: "youth-r5",
						prompt: "Which title best summarises the text?",
						options: [
							"How to find a part-time job",
							"Why influencers are dangerous",
							"Growing up: pressure and responsibility",
							"Ana's trip abroad",
						],
						answer: 2,
						explanationSl:
							"Besedilo govori o pritiskih in o odgovornosti, ki jo mladi prevzemajo.",
					},
					{
						id: "youth-r6",
						prompt: 'What does the writer mean by "There is no prize for arriving first"?',
						options: [
							"There is no reason to rush into adulthood.",
							"Competitions are bad for teenagers.",
							"Young people should work harder.",
							"Adults are always right.",
						],
						answer: 0,
						explanationSl:
							"Odraščanje ni tekma, zato se ni treba prehitro postaviti v vlogo odraslega.",
					},
				],
			},
		},
		{
			id: "fraze",
			labelSl: "Fraze",
			strand: "jezik",
			minutes: 4,
			task: {
				type: "phrases",
				id: "youth-phrases",
				phraseIds: [
					"grow-up",
					"look-up-to",
					"fit-in",
					"peer-pressure",
					"take-responsibility",
					"part-time-job",
					"role-model",
					"act-your-age",
					"independent",
				],
			},
		},
		{
			id: "vaja",
			labelSl: "Vaja",
			strand: "jezik",
			minutes: 3,
			task: {
				type: "useOfEnglish",
				id: "youth-uoe",
				items: [
					{
						id: "youth-u1",
						kind: "wordFormation",
						sentence: "Moving to the city gave him more ___.",
						base: "independent",
						accepted: ["independence"],
						phraseId: "independent",
					},
					{
						id: "youth-u2",
						kind: "wordFormation",
						sentence:
							"During the project, she learned to work ___.",
						base: "independent",
						accepted: ["independently"],
						phraseId: "independent",
					},
					{
						id: "youth-u3",
						kind: "wordFormation",
						sentence: "Many teenagers feel ___ about their future.",
						base: "certain",
						accepted: ["uncertain", "unsure"],
					},
					{
						id: "youth-u4",
						kind: "openCloze",
						sentence: "When I grow ___, I want to be a vet.",
						accepted: ["up"],
						phraseId: "grow-up",
					},
					{
						id: "youth-u5",
						kind: "openCloze",
						sentence: "Which famous person do you look up ___?",
						accepted: ["to"],
						phraseId: "look-up-to",
					},
					{
						id: "youth-u6",
						kind: "mcCloze",
						sentence:
							"It's hard to ___ in when you don't know anyone.",
						options: ["fit", "get", "put", "make"],
						answer: 0,
						phraseId: "fit-in",
					},
					{
						id: "youth-u7",
						kind: "mcCloze",
						sentence: "My grandmother has always been my role ___.",
						options: ["person", "example", "model", "star"],
						answer: 2,
						phraseId: "role-model",
					},
					{
						id: "youth-u8",
						kind: "openCloze",
						sentence:
							"Many teenagers feel peer ___ to buy expensive clothes.",
						accepted: ["pressure"],
						phraseId: "peer-pressure",
					},
				],
			},
		},
		{
			id: "posreduj",
			labelSl: "Posreduj",
			strand: "posredovanje",
			minutes: 3,
			task: {
				type: "mediation",
				id: "youth-mediation",
				reader: "sošolka, ki ne zna dobro angleško",
				source: "JOIN THE CITY YOUTH COUNCIL\n\nDo you have ideas for making our city better for young people? The City Youth Council is looking for five new members aged 15 to 19. Members meet once a month on a Thursday evening at the town hall and help decide how part of the city's youth budget is spent. Last year the council organised free outdoor concerts and put new benches in the park. You do not need any experience, just ideas and a willingness to listen. To apply, send a short video or a one-page letter explaining why you want to join. The deadline is the end of this month.",
				questions: [
					{
						id: "youth-m1",
						prompt: "Katera razlaga je za sošolko najboljša?",
						options: [
							"Youth Council išče members, pošlji video.",
							"Mestni svet mladih išče pet novih članov od 15 do 19 let. Enkrat na mesec se dobijo na občini in odločajo o delu denarja za mlade. Prijaviš se s kratkim videom ali pismom do konca meseca.",
							"Mestni svet bo letos organiziral brezplačne koncerte za vse.",
						],
						answer: 1,
						explanationSl:
							"Dobra razlaga pove, kdo išče koga, kaj člani delajo in kako se prijaviš.",
					},
					{
						id: "youth-m2",
						prompt: "Katero informacijo mora sošolka nujno izvedeti?",
						options: [
							"Da so lani postavili nove klopi v parku.",
							"Da se sestajajo na mestni hiši.",
							"Da se prijaviš s kratkim videom ali enostranskim pismom do konca meseca.",
						],
						answer: 2,
						explanationSl:
							"Brez tega podatka se ne more prijaviti.",
					},
					{
						id: "youth-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da so lani postavili nove klopi v parku.",
							"Da izkušnje niso potrebne.",
							"Da morajo biti člani stari od 15 do 19 let.",
						],
						answer: 0,
						explanationSl:
							"Lanski projekti so zanimivost; za odločitev in prijavo niso nujni.",
					},
				],
			},
		},
		{
			id: "pisi",
			labelSl: "Piši",
			strand: "tvorjenje",
			minutes: 15,
			optional: true,
			task: {
				type: "writing",
				id: "youth-writing",
				genre: "opinionEssay",
				promptSl:
					"Napiši esej o mnenju na temo »Young people today grow up too fast.« Se strinjaš? Navedi argumente za in proti ter zaključi s svojim mnenjem.",
				minWords: 150,
				maxWords: 180,
				usePhraseIds: [
					"grow-up",
					"peer-pressure",
					"take-responsibility",
					"role-model",
					"independent",
				],
			},
		},
	],
};
