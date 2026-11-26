import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const mediaMission: Mission = {
	id: "media",
	order: 8,
	band: "B2",
	themeSl: "Sodobna komunikacija in mediji",
	title: "Who decides what you see?",
	icon: openmoji("1F4F1"),
	phrases: [
		{
			id: "raise-awareness",
			en: "raise awareness",
			kind: "collocation",
			definition:
				"to make more people know about and understand a problem",
			sl: "ozaveščati (javnost) o čem",
			example:
				"The workshop aims to raise awareness of how apps collect our data.",
		},
		{
			id: "cater-to-interests",
			en: "cater to sb's interests",
			kind: "collocation",
			definition:
				"to provide exactly what a person or group wants or likes",
			sl: "ustreči interesom koga, prilagajati se komu",
			example:
				"Streaming services cater to our interests so well that we rarely look elsewhere.",
			form: "cater to our interests",
		},
		{
			id: "feed-the-algorithm",
			en: "feed the algorithm",
			kind: "collocation",
			definition:
				"to give a recommendation system data by clicking, liking or watching",
			sl: "hraniti algoritem (s svojimi kliki)",
			example:
				"Every time you pause on a video, you feed the algorithm a little more.",
		},
		{
			id: "go-viral",
			en: "go viral",
			kind: "collocation",
			definition:
				"to spread very quickly online because many people share it",
			sl: "postati viralen, bliskovito se razširiti po spletu",
			example: "Her short clip about a lost cat went viral overnight.",
			form: "went viral",
		},
		{
			id: "scroll-through",
			en: "scroll through",
			kind: "phrasal-verb",
			definition: "to move quickly through content on a screen",
			sl: "listati, drseti po (vsebini na zaslonu)",
			example: "I scroll through my feed on the bus every morning.",
		},
		{
			id: "fall-for",
			en: "fall for (sth)",
			kind: "phrasal-verb",
			definition:
				"to believe something that is not true; to be tricked by it",
			sl: "nasesti čemu",
			example: "Thousands of people fell for the fake headline.",
			form: "fell for",
		},
		{
			id: "pinch-of-salt",
			en: "take sth with a pinch of salt",
			kind: "idiom",
			definition:
				"to not completely believe something because it may be untrue",
			sl: "vzeti kaj z rezervo",
			example:
				"You should take celebrity health tips with a pinch of salt.",
			form: "with a pinch of salt",
		},
		{
			id: "decide",
			en: "decide",
			kind: "word-family",
			definition:
				"to choose what to do after thinking about the possibilities",
			sl: "odločiti se",
			example:
				"It is hard to decide what to believe when every feed looks different.",
			family: [
				{ word: "decide", pos: "glagol" },
				{ word: "decision", pos: "samostalnik" },
				{ word: "decisive", pos: "pridevnik" },
				{ word: "indecisive", pos: "nasprotje" },
			],
		},
		{
			id: "make-a-decision",
			en: "make a decision",
			kind: "collocation",
			definition:
				"to choose what to do (we say make, not do, a decision)",
			sl: "sprejeti odločitev",
			example: "Don't let an app make a decision for you.",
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
				id: "media-reading",
				title: "Who decides what you see?",
				text: [
					"Open any social media app and the first thing you see has not been chosen by a person. It has been selected by a recommendation algorithm, a set of rules that predicts what will keep you watching. Every like, share and pause **feeds the algorithm**, which then shows you more of the same.",
					"At first glance, this seems helpful. Platforms want to **cater to our interests**, and most of us enjoy a feed full of football clips, recipes or music we already love. The problem is that we rarely notice what is missing. If you never click on science news, the app may simply stop showing it to you. Researchers call this a filter bubble: a personal version of the internet that slowly gets narrower.",
					"Algorithms also reward strong emotions. Posts that make people angry or shocked tend to **go viral**, because strong feelings lead to more comments and shares. That is why a dramatic rumour can travel faster than a careful correction. When we **scroll through** dozens of posts in a few minutes, there is little time to check where a claim comes from, and even smart readers sometimes **fall for** misleading headlines.",
					"None of this means you should delete your apps. It means using them with your eyes open. Follow a few accounts that disagree with you. Search for topics instead of waiting for them to appear. Treat surprising claims, especially ones without a source, **with a pinch of salt**. Some schools now run media literacy lessons in which students compare how two different feeds present the same event, and many are surprised by how different the results look.",
					"The algorithm is very good at guessing what you will click. It is much worse at guessing what you need to know. That part is still your job.",
				].join("\n\n"),
				questions: [
					{
						id: "media-r1",
						prompt: "Recommendation algorithms use what you have done before to choose what you see next.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"Besedilo pravi, da vsak všeček, deljenje in premor »hranijo algoritem«, ki nato pokaže več podobnega.",
					},
					{
						id: "media-r2",
						prompt: "The writer believes most people dislike personalised feeds.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"Piše ravno nasprotno: »most of us enjoy a feed full of …«.",
					},
					{
						id: "media-r3",
						prompt: "Filter bubbles affect teenagers more than adults.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Besedilo razloži filter bubble, a starosti uporabnikov sploh ne omenja.",
					},
					{
						id: "media-r4",
						prompt: "According to the text, posts that cause anger or shock usually spread faster.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»Posts that make people angry or shocked tend to go viral.«",
					},
					{
						id: "media-r5",
						prompt: "What is the main purpose of the text?",
						options: [
							"To persuade readers to stop using social media",
							"To explain how feeds are shaped and how to use them more wisely",
							"To compare the most popular social media platforms",
							"To describe one media literacy lesson in detail",
						],
						answer: 1,
						explanationSl:
							"Avtor razloži, kako deluje algoritem, in svetuje, kako ga uporabljati pametneje. Izrecno pravi, da aplikacij ni treba izbrisati.",
					},
					{
						id: "media-r6",
						prompt: "What does the writer suggest in the last paragraph?",
						options: [
							"Algorithms will soon understand what users really need.",
							"Users have to find important information for themselves.",
							"Apps should not be allowed to recommend content.",
							"Clicking less will stop the algorithm from working.",
						],
						answer: 1,
						explanationSl:
							"»That part is still your job« pomeni, da moramo pomembne informacije poiskati sami.",
					},
				],
			},
		},
		{
			id: "poslusaj",
			labelSl: "Poslušaj",
			strand: "sprejemanje",
			minutes: 4,
			task: {
				type: "listening",
				id: "media-listening",
				recordingId: "media-podcast",
				questions: [
					{
						id: "media-l1",
						prompt: "What is the conversation mainly about?",
						options: [
							"How feeds choose content and how to control them",
							"How to bake sourdough bread at home",
							"A report on teenagers' reading habits",
							"The history of podcasts",
						],
						answer: 0,
						explanationSl:
							"Kruh je le primer. Gre za to, kako algoritem izbira vsebino in kaj lahko storimo.",
					},
					{
						id: "media-l2",
						prompt: "What will the next part of the programme be about?",
						options: [
							"An interview with a famous baker",
							"A listener who spent a week without recommendations",
							"Tips for making short news videos",
						],
						answer: 1,
						explanationSl:
							"Hannah na koncu napove poslušalca, ki je teden dni živel brez priporočil.",
					},
					{
						id: "media-l3",
						prompt: "Why did Hannah's feed fill up with bakery videos?",
						options: [
							"She searched for bakeries near her home.",
							"Marcus kept sending her bread videos.",
							"She watched one sourdough video to the end.",
							"She liked dozens of posts about bread.",
						],
						answer: 2,
						explanationSl:
							"Pogledala je en sam video do konca, kar je algoritem razumel kot veliko zanimanje.",
					},
					{
						id: "media-l4",
						prompt: "How often does Marcus check the accounts he follows?",
						options: [
							"Every day",
							"Once a week",
							"Once a month",
							"Once a year",
						],
						answer: 2,
						explanationSl:
							"»Once a month I go through who I follow.«",
					},
					{
						id: "media-l5",
						prompt: "What is Marcus's opinion about getting news from short videos?",
						options: [
							"It isn't necessarily a problem.",
							"It is always harmful.",
							"It is better than reading articles.",
						],
						answer: 0,
						explanationSl:
							"Pravi »I don't think that's automatically bad«; težava je le, če vidiš samo eno plat.",
					},
					{
						id: "media-l6",
						prompt: "What does Hannah do when a post makes her furious straight away?",
						options: [
							"She reports it to the platform.",
							"She shares it with a warning.",
							"She waits an hour before sharing anything.",
						],
						answer: 2,
						explanationSl:
							"To je njeno »one-hour rule«: ne deli takoj, počaka eno uro.",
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
				id: "media-phrases",
				phraseIds: [
					"raise-awareness",
					"cater-to-interests",
					"feed-the-algorithm",
					"go-viral",
					"scroll-through",
					"fall-for",
					"pinch-of-salt",
					"decide",
					"make-a-decision",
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
				id: "media-uoe",
				items: [
					{
						id: "media-u1",
						kind: "wordFormation",
						sentence:
							"It took her weeks to reach a final ___ about which university to apply to.",
						base: "decide",
						accepted: ["decision"],
						phraseId: "decide",
					},
					{
						id: "media-u2",
						kind: "wordFormation",
						sentence:
							"He is so ___ that he needs twenty minutes to choose a pizza.",
						base: "decide",
						accepted: ["indecisive"],
						phraseId: "decide",
					},
					{
						id: "media-u3",
						kind: "wordFormation",
						sentence:
							"A rumour often spreads faster than ___ information from experts.",
						base: "rely",
						accepted: ["reliable"],
					},
					{
						id: "media-u4",
						kind: "openCloze",
						sentence:
							"Don't fall ___ every shocking headline you see online.",
						accepted: ["for"],
						phraseId: "fall-for",
					},
					{
						id: "media-u5",
						kind: "openCloze",
						sentence:
							"The campaign helped raise awareness ___ online privacy among teenagers.",
						accepted: ["of", "about"],
						phraseId: "raise-awareness",
					},
					{
						id: "media-u6",
						kind: "mcCloze",
						sentence:
							"Her post about the lost dog ___ viral within hours.",
						options: ["went", "did", "made", "took"],
						answer: 0,
						phraseId: "go-viral",
					},
					{
						id: "media-u7",
						kind: "mcCloze",
						sentence:
							"Take reviews written by the company itself with a ___ of salt.",
						options: ["piece", "pinch", "spoon", "handful"],
						answer: 1,
						phraseId: "pinch-of-salt",
					},
					{
						id: "media-u8",
						kind: "openCloze",
						sentence:
							"Most apps are designed to cater ___ their users' interests.",
						accepted: ["to", "for"],
						phraseId: "cater-to-interests",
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
				id: "media-mediation",
				reader: "babica",
				source: "MEDIA LITERACY WORKSHOP – OPEN TO FAMILIES\n\nNot sure whether that viral video is real? Join us for a free two-hour workshop in the school library next Thursday from 5 to 7 p.m. Students and family members of all ages are welcome, and no technical knowledge is needed. You will learn how to check where a photo comes from, how to spot a fake news website and why your feed shows you some posts and hides others. Bring a phone or tablet if you have one; we will have a few spare devices. Places are limited to 30, so please sign up at the school office by Monday. Coffee and biscuits will be provided. The workshop is run by our third-year media club.",
				questions: [
					{
						id: "media-m1",
						prompt: "Katera razlaga je za babico najboljša?",
						options: [
							"Babi, naslednji četrtek od 17. do 19. ure bo v šolski knjižnici brezplačna delavnica, kjer se naučiš preveriti, ali je nekaj na spletu res. Greva skupaj?",
							"Babi, to je media literacy workshop o viral videih in fake news websites.",
							"Babi, v šoli bodo naslednji četrtek prodajali rabljene telefone in tablice.",
						],
						answer: 0,
						explanationSl:
							"Dobra posredovana razlaga je v slovenščini, preprosta in pove, kaj, kdaj in kje.",
					},
					{
						id: "media-m2",
						prompt: "Katero informacijo mora babica nujno izvedeti?",
						options: [
							"Delavnico vodi medijski krožek tretjega letnika.",
							"Prijaviti se je treba v tajništvu do ponedeljka, ker je mest samo 30.",
							"Na delavnici bosta kava in piškoti.",
						],
						answer: 1,
						explanationSl:
							"Brez prijave do ponedeljka babica ne bo mogla priti, zato je to ključno.",
					},
					{
						id: "media-m3",
						prompt: "Kaj lahko izpustiš, ker za babico ni pomembno?",
						options: [
							"Da je delavnica brezplačna.",
							"Da lahko prinese telefon, če ga ima.",
							"Da delavnico pripravlja medijski krožek tretjega letnika.",
						],
						answer: 2,
						explanationSl:
							"Kdo pripravlja delavnico, babici ne pomaga pri odločitvi ali udeležbi.",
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
				id: "media-writing",
				genre: "opinionEssay",
				promptSl:
					"Napiši esej o mnenju na temo »Družbena omrežja nam kažejo samo to, kar želimo videti.« Ali se strinjaš? Navedi vsaj dva argumenta, omeni tudi nasprotno stališče in zaključi s svojim mnenjem.",
				minWords: 180,
				maxWords: 220,
				usePhraseIds: [
					"feed-the-algorithm",
					"cater-to-interests",
					"raise-awareness",
					"pinch-of-salt",
					"make-a-decision",
				],
			},
		},
	],
};
