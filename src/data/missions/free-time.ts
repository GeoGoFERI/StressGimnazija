import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const freeTimeMission: Mission = {
	id: "free-time",
	order: 1,
	band: "B1",
	themeSl: "Preživljanje prostega časa",
	title: "More than a hobby",
	icon: openmoji("1F3B8"),
	phrases: [
		{
			id: "take-up",
			en: "take up",
			kind: "phrasal-verb",
			definition: "to start doing a new activity or hobby",
			sl: "začeti se ukvarjati s čim",
			example: "Last year I took up climbing with my cousin.",
			form: "took up",
		},
		{
			id: "give-up",
			en: "give up",
			kind: "phrasal-verb",
			definition: "to stop doing something you did regularly",
			sl: "opustiti, nehati s čim",
			example: "She gave up the piano when she started secondary school.",
			form: "gave up",
		},
		{
			id: "spare-time",
			en: "spare time",
			kind: "collocation",
			definition: "time when you are not working or studying",
			sl: "prosti čas",
			example: "What do you usually do in your spare time?",
		},
		{
			id: "keen-on",
			en: "be keen on (sth)",
			kind: "collocation",
			definition: "to like something a lot or be very interested in it",
			sl: "biti navdušen nad čim",
			example: "My brother is really keen on football.",
			form: "keen on",
		},
		{
			id: "make-progress",
			en: "make progress",
			kind: "collocation",
			definition: "to improve or get closer to a goal",
			sl: "napredovati",
			example:
				"After two months of practice, I started to make progress.",
		},
		{
			id: "join-a-club",
			en: "join a club",
			kind: "collocation",
			definition:
				"to become a member of a group of people with the same interest",
			sl: "včlaniti se v klub ali krožek",
			example: "Why don't you join a club at school?",
		},
		{
			id: "let-off-steam",
			en: "let off steam",
			kind: "idiom",
			definition:
				"to do something active to get rid of stress or strong feelings",
			sl: "sprostiti napetost, izpustiti paro",
			example: "After exams, we play basketball to let off steam.",
		},
		{
			id: "relax",
			en: "relax",
			kind: "word-family",
			definition: "to rest and become calm after work or effort",
			sl: "sprostiti se",
			example: "Reading is how I relax after a long day.",
			family: [
				{ word: "relax", pos: "glagol" },
				{ word: "relaxation", pos: "samostalnik" },
				{ word: "relaxing", pos: "pridevnik" },
				{ word: "stressful", pos: "nasprotje" },
			],
		},
		{
			id: "hang-out",
			en: "hang out (with sb)",
			kind: "register-pair",
			definition:
				"informal for 'spend time with'; in formal writing use 'spend time'",
			sl: "družiti se, postopati (pogovorno)",
			example: "On Fridays we usually hang out at the skate park.",
			form: "hang out",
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
				id: "free-time-reading",
				title: "More than a hobby",
				text: [
					'When Maja was fifteen, she had almost no **spare time**. School finished at three, then there was homework, and in the evening she usually watched videos until she fell asleep. "I wasn\'t unhappy," she says, "but every day felt the same."',
					"Everything changed when a friend invited her to an indoor climbing wall. Maja was terrible at first. Her arms hurt after ten minutes and she could not reach the top once. But she liked the feeling of solving a problem with her whole body, so she **took up** climbing and went back the following week.",
					"Now, two years later, she trains three times a week. She decided to **join a club** because training alone was hard to organise, and the coaches showed her how to **make progress** safely. Climbing has also become her way to **let off steam**. \"After a bad test, I go to the wall. When I'm hanging from my fingertips, I can't think about chemistry.\"",
					"Maja's story is not unusual. Many teenagers say that a hobby helps them meet people outside their class and gives them something to look forward to. It does not have to be a sport. Music, drawing, cooking or volunteering can do the same job. The important thing, Maja says, is to choose something you do for yourself, not for your marks.",
				].join("\n\n"),
				questions: [
					{
						id: "free-time-r1",
						prompt: "Before she started climbing, Maja spent most evenings watching videos.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»In the evening she usually watched videos until she fell asleep.«",
					},
					{
						id: "free-time-r2",
						prompt: "Maja was good at climbing from the first day.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"Na začetku ji ni šlo: »Maja was terrible at first.«",
					},
					{
						id: "free-time-r3",
						prompt: "Maja's friend works as a climbing coach.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Besedilo omeni le, da jo je prijateljica povabila. O njenem delu ne pove nič.",
					},
					{
						id: "free-time-r4",
						prompt: "Maja joined a club partly because it was difficult to plan training on her own.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl: "»Training alone was hard to organise.«",
					},
					{
						id: "free-time-r5",
						prompt: "What is the main idea of the text?",
						options: [
							"A hobby can bring balance and new friends into a busy life.",
							"Climbing is the best sport for teenagers.",
							"Teenagers spend too much time watching videos.",
							"Clubs are cheaper than training alone.",
						],
						answer: 0,
						explanationSl:
							"Majina zgodba je primer. Zadnji odstavek pove, da lahko enako stori katerikoli hobi.",
					},
					{
						id: "free-time-r6",
						prompt: 'What does Maja mean when she says she "can\'t think about chemistry" on the wall?',
						options: [
							"She finds chemistry boring.",
							"Climbing helps her forget her worries for a while.",
							"She has no time to study.",
							"Climbing is harder than chemistry.",
						],
						answer: 1,
						explanationSl:
							"Na steni se mora tako zbrati, da pozabi na slab test. Plezanje ji pomaga sprostiti napetost.",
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
				id: "free-time-phrases",
				phraseIds: [
					"take-up",
					"give-up",
					"spare-time",
					"keen-on",
					"make-progress",
					"join-a-club",
					"let-off-steam",
					"relax",
					"hang-out",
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
				id: "free-time-uoe",
				items: [
					{
						id: "free-time-u1",
						kind: "wordFormation",
						sentence: "Yoga is a very ___ way to end the day.",
						base: "relax",
						accepted: ["relaxing"],
						phraseId: "relax",
					},
					{
						id: "free-time-u2",
						kind: "wordFormation",
						sentence: "For me, music is the best form of ___.",
						base: "relax",
						accepted: ["relaxation"],
						phraseId: "relax",
					},
					{
						id: "free-time-u3",
						kind: "wordFormation",
						sentence: "Learning an instrument takes a lot of ___.",
						base: "patient",
						accepted: ["patience"],
					},
					{
						id: "free-time-u4",
						kind: "openCloze",
						sentence:
							"I took ___ photography when I got my first camera.",
						accepted: ["up"],
						phraseId: "take-up",
					},
					{
						id: "free-time-u5",
						kind: "openCloze",
						sentence: "Are you keen ___ joining the school choir?",
						accepted: ["on"],
						phraseId: "keen-on",
					},
					{
						id: "free-time-u6",
						kind: "mcCloze",
						sentence: "He ___ up tennis after he hurt his knee.",
						options: ["gave", "took", "made", "put"],
						answer: 0,
						phraseId: "give-up",
					},
					{
						id: "free-time-u7",
						kind: "mcCloze",
						sentence:
							"With regular practice, you'll ___ progress quickly.",
						options: ["do", "make", "get", "have"],
						answer: 1,
						phraseId: "make-progress",
					},
					{
						id: "free-time-u8",
						kind: "openCloze",
						sentence: "What do you like doing in your ___ time?",
						accepted: ["spare", "free"],
						phraseId: "spare-time",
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
				id: "free-time-mediation",
				reader: "mlajši brat",
				source: "SUMMER AT THE YOUTH CENTRE\n\nBored this summer? From 7 to 25 July, the Youth Centre is running free afternoon workshops for anyone aged 10 to 15. Choose from street dance, comic drawing, beginner guitar and outdoor games. Each workshop meets on Monday, Wednesday and Friday from 2 to 4 p.m. You don't need any experience, but please bring a water bottle and comfortable clothes. Places are limited, so register online by 30 June. A parent or guardian must sign the registration form. The centre is next to the bus station and has free bicycle parking.",
				questions: [
					{
						id: "free-time-m1",
						prompt: "Katera razlaga je za mlajšega brata najboljša?",
						options: [
							"Julija bodo v mladinskem centru brezplačne popoldanske delavnice: ples, risanje stripov, kitara in igre na prostem. Bi šel?",
							"Youth Centre ima summer workshops for ages 10 to 15, free.",
							"Poleti bo mladinski center zaprt, zato bodo delavnice na avtobusni postaji.",
						],
						answer: 0,
						explanationSl:
							"Bratu povemo v slovenščini, kaj, kdaj in za koga je. Druga razlaga je pol v angleščini, tretja je napačna.",
					},
					{
						id: "free-time-m2",
						prompt: "Katero informacijo mora brat nujno izvedeti?",
						options: [
							"Center ima brezplačno parkirišče za kolesa.",
							"Prijaviti se mora do 30. junija, prijavnico pa mora podpisati eden od staršev.",
							"Center je zraven avtobusne postaje.",
						],
						answer: 1,
						explanationSl:
							"Brez pravočasne prijave in podpisa staršev ne more sodelovati.",
					},
					{
						id: "free-time-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da so delavnice brezplačne.",
							"Da mora s sabo prinesti vodo in udobna oblačila.",
							"Da ima center brezplačno parkirišče za kolesa.",
						],
						answer: 2,
						explanationSl:
							"Parkirišče za kolesa je obrobna podrobnost; ostalo vpliva na to, ali in kako bo sodeloval.",
					},
				],
			},
		},
		{
			id: "pisi",
			labelSl: "Piši",
			strand: "tvorjenje",
			minutes: 12,
			optional: true,
			task: {
				type: "writing",
				id: "free-time-writing",
				genre: "informalEmail",
				promptSl:
					"Prijateljica iz Anglije te je v e-sporočilu vprašala, kaj počneš v prostem času. Odgovori ji: opiši svoj hobi, povej, kako si začel(a) in zakaj ti je všeč, ter jo povabi, da ga poskusi s tabo, ko pride na obisk.",
				minWords: 120,
				maxWords: 150,
				usePhraseIds: [
					"take-up",
					"spare-time",
					"keen-on",
					"let-off-steam",
					"hang-out",
				],
			},
		},
	],
};
