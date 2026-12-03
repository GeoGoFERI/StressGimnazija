import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const natureMission: Mission = {
	id: "nature",
	order: 6,
	band: "B2",
	themeSl: "Narava in nenehno spreminjanje",
	title: "Car-free city centres",
	icon: openmoji("1F6B2"),
	phrases: [
		{
			id: "cut-down-on",
			en: "cut down on (sth)",
			kind: "phrasal-verb",
			definition: "to reduce the amount of something you use or do",
			sl: "zmanjšati (porabo česa)",
			example: "The city wants to cut down on traffic in the old town.",
			form: "cut down on",
		},
		{
			id: "phase-out",
			en: "phase out",
			kind: "phrasal-verb",
			definition: "to stop using something gradually, in stages",
			sl: "postopoma opustiti",
			example: "Many cities plan to phase out diesel buses.",
		},
		{
			id: "air-pollution",
			en: "air pollution",
			kind: "collocation",
			definition: "harmful substances such as gases and dust in the air",
			sl: "onesnaženost zraka",
			example: "Air pollution is often worst near busy roads.",
		},
		{
			id: "public-transport",
			en: "public transport",
			kind: "collocation",
			definition: "buses, trams and trains that everyone can use",
			sl: "javni prevoz",
			example:
				"If public transport were cheaper, more people would use it.",
		},
		{
			id: "pedestrian-zone",
			en: "pedestrian zone",
			kind: "collocation",
			definition: "an area of a town where cars are not allowed",
			sl: "območje za pešce",
			example: "Our main square became a pedestrian zone ten years ago.",
		},
		{
			id: "carbon-footprint",
			en: "carbon footprint",
			kind: "collocation",
			definition: "the amount of carbon dioxide your activities produce",
			sl: "ogljični odtis",
			example: "Cycling to school reduces your carbon footprint.",
		},
		{
			id: "drop-in-the-ocean",
			en: "a drop in the ocean",
			kind: "idiom",
			definition: "a very small amount compared with what is needed",
			sl: "kaplja v morje",
			example:
				"One car-free day is a drop in the ocean, but it's a start.",
		},
		{
			id: "pollute",
			en: "pollute",
			kind: "word-family",
			definition: "to make air, water or land dirty and harmful",
			sl: "onesnažiti",
			example: "Old cars pollute the air much more than new ones.",
			family: [
				{ word: "pollute", pos: "glagol" },
				{ word: "pollution", pos: "samostalnik" },
				{ word: "polluted", pos: "pridevnik" },
				{ word: "unpolluted", pos: "nasprotje" },
			],
		},
		{
			id: "remove",
			en: "get rid of → remove",
			kind: "register-pair",
			definition: "formal word for 'get rid of' or 'take away'",
			sl: "odstraniti (formalno)",
			example:
				"The council plans to remove parking spaces from the centre.",
			form: "remove",
		},
	],
	steps: [
		{
			id: "beri",
			labelSl: "Beri",
			strand: "sprejemanje",
			minutes: 6,
			task: {
				type: "reading",
				id: "nature-reading",
				title: "Car-free city centres",
				text: [
					"Imagine walking through your town centre and hearing birds instead of engines. For residents of several European cities, from Oslo in Norway to Pontevedra in Spain, this is no longer a dream. Their councils decided to **cut down on** traffic by turning central streets into a **pedestrian zone** and removing most parking spaces.",
					"Supporters say the benefits are obvious. Fewer cars mean less noise and less **air pollution**, which is linked to breathing problems, especially in children and older people. Streets that were once full of parked cars can be used for trees, benches and outdoor cafés. Many people also argue that every individual should try to reduce their **carbon footprint**, and leaving the car at home is one of the simplest ways to do it.",
					"Not everyone is convinced, however. Shop owners often worry that customers will go to out-of-town shopping centres if they cannot park close by. People with disabilities and elderly residents may find it harder to reach doctors or shops. Critics also point out that a car-free centre is only fair if **public transport** is frequent, cheap and reliable; otherwise, people who live in villages without a good bus service are simply shut out.",
					"The experience so far is mixed but encouraging. In some cities, shops reported fewer customers in the first months, followed by a recovery as more people began to walk and cycle into town. Others found that delivery vans and taxis still needed special permits, so the centre never became completely car-free.",
					"Perhaps the real lesson is that removing cars is not enough on its own. Cities that succeed tend to plan carefully, listen to local businesses and **phase out** traffic step by step rather than overnight.",
				].join("\n\n"),
				questions: [
					{
						id: "nature-r1",
						prompt: "Oslo and Pontevedra have reduced the number of cars in their centres.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"Obe mesti sta zmanjšali promet in odstranili večino parkirnih mest.",
					},
					{
						id: "nature-r2",
						prompt: "According to supporters, air pollution affects only older people.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"»…especially in children and older people« – ne samo starejše.",
					},
					{
						id: "nature-r3",
						prompt: "Shop owners in Oslo lost half of their customers.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Besedilo pove le, da so »nekatera mesta« sprva poročala o manj kupcih. Številk za Oslo ni.",
					},
					{
						id: "nature-r4",
						prompt: "Critics believe a car-free centre needs good public transport to be fair.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…only fair if public transport is frequent, cheap and reliable.«",
					},
					{
						id: "nature-r5",
						prompt: "What is the writer's overall view?",
						options: [
							"Car-free centres always harm local shops.",
							"All cities should ban cars immediately.",
							"Car-free centres can work if they are carefully planned.",
							"Public transport is too expensive to improve.",
						],
						answer: 2,
						explanationSl:
							"Zadnji odstavek: uspejo mesta, ki skrbno načrtujejo in promet zmanjšujejo postopoma.",
					},
					{
						id: "nature-r6",
						prompt: "What can we infer from the information about delivery vans and taxis?",
						options: [
							"Completely removing traffic is difficult in practice.",
							"Taxis pollute more than private cars.",
							"Delivery vans were banned in all cities.",
							"Permits are too expensive for businesses.",
						],
						answer: 0,
						explanationSl:
							"Ker so dostavna vozila in taksiji še vedno potrebovali dovoljenja, središče ni postalo popolnoma brez avtomobilov.",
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
				id: "nature-listening",
				recordingId: "city-debate",
				questions: [
					{
						id: "nature-l1",
						prompt: "What is the report mainly about?",
						options: [
							"A summer festival in the old town",
							"A café owner's view on car-free Saturdays",
							"How to open a café",
							"Problems with school buses",
						],
						answer: 1,
						explanationSl:
							"Voditeljica vpraša lastnika kavarne, kaj meni o sobotah brez avtomobilov.",
					},
					{
						id: "nature-l2",
						prompt: "Where is the reporter during the interview?",
						options: [
							"In a radio studio",
							"At a bus station",
							"Outside a café in the old town",
						],
						answer: 2,
						explanationSl:
							"»I'm standing outside a little café in the old town.«",
					},
					{
						id: "nature-l3",
						prompt: "How long has Jonas had his café?",
						options: [
							"Three years",
							"Twelve years",
							"Thirteen years",
						],
						answer: 2,
						explanationSl:
							"Najprej reče dvanajst let, nato se popravi: »no, thirteen now«.",
					},
					{
						id: "nature-l4",
						prompt: "When are Jonas's milk and bread delivered?",
						options: [
							"At seven in the morning",
							"At ten in the morning",
							"In the afternoon",
						],
						answer: 0,
						explanationSl:
							"»My milk and bread arrive at seven in the morning.«",
					},
					{
						id: "nature-l5",
						prompt: "How did Jonas feel about the plan at first?",
						options: ["Excited", "Very angry", "Not interested"],
						answer: 1,
						explanationSl: "»At the beginning I was very angry.«",
					},
					{
						id: "nature-l6",
						prompt: "What is Jonas's opinion now?",
						options: [
							"He is completely against the plan.",
							"He will accept a trial if the city improves buses and access.",
							"He thinks cars should be banned every day.",
						],
						answer: 1,
						explanationSl:
							"»Let's try it, but the city must do its part« – več avtobusov in dostop za ljudi, ki ne morejo daleč hoditi.",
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
				id: "nature-phrases",
				phraseIds: [
					"cut-down-on",
					"phase-out",
					"air-pollution",
					"public-transport",
					"pedestrian-zone",
					"carbon-footprint",
					"drop-in-the-ocean",
					"pollute",
					"remove",
				],
			},
		},
		{
			id: "vaja",
			labelSl: "Vaja",
			strand: "jezik",
			minutes: 3,
			task: {
				type: "linkers",
				id: "nature-linkers",
				items: [
					{
						id: "nature-k1",
						prompt: "The centre is much quieter now. ___, some shop owners are still unhappy.",
						options: ["Therefore", "Nevertheless", "Furthermore"],
						answer: 1,
						explanationSl:
							"»Nevertheless« (kljub temu) uvaja nasprotje prejšnji misli.",
					},
					{
						id: "nature-k2",
						prompt: "Residents support the plan, ___ many shop owners are against it.",
						options: ["whereas", "so that", "because of"],
						answer: 0,
						explanationSl:
							"»Whereas« primerja dve nasprotni stališči v isti povedi.",
					},
					{
						id: "nature-k3",
						prompt: "The ban will only work ___ public transport improves.",
						options: ["despite", "so as", "provided that"],
						answer: 2,
						explanationSl:
							"»Provided that« (pod pogojem, da) uvaja pogoj.",
					},
					{
						id: "nature-k4",
						prompt: "The council built new cycle lanes ___ encourage people to leave their cars at home.",
						options: ["in order to", "so that", "because"],
						answer: 0,
						explanationSl:
							"Za »in order to« sledi nedoločnik (encourage); za »so that« bi potrebovali cel stavek z osebkom.",
					},
					{
						id: "nature-k5",
						prompt: "The tram did not run on Monday ___ the strike.",
						options: ["although", "owing to", "whereas"],
						answer: 1,
						explanationSl:
							"»Owing to« (zaradi) uvaja vzrok, za njim pa sledi samostalnik.",
					},
					{
						id: "nature-k6",
						prompt: "Cars are convenient. ___, they take up a lot of space.",
						options: [
							"On the other hand",
							"As a result",
							"For instance",
						],
						answer: 0,
						explanationSl:
							"»On the other hand« predstavi drugo plat iste stvari.",
					},
					{
						id: "nature-k7",
						prompt: "The new tram is faster than the old bus. ___, the tickets are cheaper.",
						options: ["However", "Instead", "Furthermore"],
						answer: 2,
						explanationSl:
							"»Furthermore« doda še eno prednost v isti smeri.",
					},
					{
						id: "nature-k8",
						prompt: "Fewer cars entered the centre. ___, the air quality improved.",
						options: ["Consequently", "Nevertheless", "Whereas"],
						answer: 0,
						explanationSl:
							"»Consequently« (posledično) uvaja posledico.",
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
				id: "nature-mediation",
				reader: "sosed, ki ima trgovino v starem mestnem jedru",
				source: "CAR-FREE SATURDAYS: WHAT YOU NEED TO KNOW\n\nFrom 1 May, the old town will be closed to private cars every Saturday from 8 a.m. to 8 p.m. Residents with a valid parking permit may still drive to their homes but must not park on the main square. Deliveries to shops are allowed until 10 a.m. Buses to the centre will run every ten minutes instead of every twenty, and tickets will be free on Saturdays during the trial. The trial will last six months, after which residents and business owners will be invited to give their opinion in an online survey. For questions, please contact the city transport office.",
				questions: [
					{
						id: "nature-m1",
						prompt: "Katera razlaga je za soseda najboljša?",
						options: [
							"Od 1. maja bo staro mestno jedro ob sobotah med 8. in 20. uro zaprto za avtomobile. Dostava v trgovine je dovoljena do 10. ure. Poskus traja pol leta, nato bo spletna anketa tudi za lastnike trgovin.",
							"Ob sobotah bo center car-free, deliveries do 10.",
							"Od maja bo staro mestno jedro za vedno zaprto za vse avtomobile in dostavo.",
						],
						answer: 0,
						explanationSl:
							"Prva razlaga je točna in v slovenščini; tretja je napačna (gre za poskus, dostava je dovoljena).",
					},
					{
						id: "nature-m2",
						prompt: "Katero informacijo mora sosed nujno izvedeti?",
						options: [
							"Da bodo avtobusi vozili na deset minut.",
							"Da je dostava v trgovine ob sobotah dovoljena samo do 10. ure.",
							"Da bodo vozovnice ob sobotah brezplačne.",
						],
						answer: 1,
						explanationSl:
							"Za lastnika trgovine je ključno, kdaj lahko dobi blago.",
					},
					{
						id: "nature-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da bo po poskusu anketa tudi za lastnike trgovin.",
							"Da poskus traja šest mesecev.",
							"Da stanovalci z dovolilnico lahko pripeljejo do doma.",
						],
						answer: 2,
						explanationSl:
							"Sosed ima v jedru trgovino, ne stanovanja, zato ga pravilo za stanovalce ne zadeva.",
					},
				],
			},
		},
		{
			id: "pisi",
			labelSl: "Piši",
			strand: "tvorjenje",
			minutes: 20,
			optional: true,
			task: {
				type: "writing",
				id: "nature-writing",
				genre: "opinionEssay",
				promptSl:
					"Mestni svet razmišlja, da bi središče tvojega kraja zaprl za avtomobile. Napiši esej o mnenju: navedi prednosti in slabosti, upoštevaj različne skupine prebivalcev in jasno zapiši svoje stališče.",
				minWords: 180,
				maxWords: 220,
				usePhraseIds: [
					"cut-down-on",
					"air-pollution",
					"public-transport",
					"carbon-footprint",
					"drop-in-the-ocean",
				],
			},
		},
	],
};
