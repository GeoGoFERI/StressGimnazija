import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const globalMission: Mission = {
	id: "global",
	order: 12,
	band: "C1",
	themeSl: "Globalizacija, mobilnost, migracije",
	title: "A year abroad",
	icon: openmoji("1F30D"),
	phrases: [
		{
			id: "settle-in",
			en: "settle in",
			kind: "phrasal-verb",
			definition: "to become familiar and comfortable in a new place",
			sl: "vživeti se, privaditi se",
			example: "It took me about a month to settle in.",
		},
		{
			id: "pick-up",
			en: "pick up (a language)",
			kind: "phrasal-verb",
			definition: "to learn something without formal study",
			sl: "naučiti se mimogrede, pobrati",
			example: "She picked up Italian while working in Rome.",
			form: "picked up",
		},
		{
			id: "culture-shock",
			en: "culture shock",
			kind: "collocation",
			definition:
				"the confusion you feel in a culture very different from your own",
			sl: "kulturni šok",
			example:
				"Many exchange students experience culture shock in the first weeks.",
		},
		{
			id: "broaden-your-horizons",
			en: "broaden your horizons",
			kind: "collocation",
			definition:
				"to increase your knowledge and experience of the world",
			sl: "razširiti si obzorja",
			example: "Studying abroad is a great way to broaden your horizons.",
		},
		{
			id: "host-family",
			en: "host family",
			kind: "collocation",
			definition:
				"a family that lets a foreign student live in their home",
			sl: "družina gostiteljica",
			example: "My host family taught me how to cook traditional dishes.",
		},
		{
			id: "language-barrier",
			en: "language barrier",
			kind: "collocation",
			definition:
				"difficulty communicating because people speak different languages",
			sl: "jezikovna ovira",
			example:
				"At first, the language barrier made simple tasks difficult.",
		},
		{
			id: "fish-out-of-water",
			en: "(feel like) a fish out of water",
			kind: "idiom",
			definition:
				"someone who feels uncomfortable in an unfamiliar situation",
			sl: "(počutiti se) kot riba na suhem",
			example:
				"During my first week in Glasgow, I felt like a fish out of water.",
			form: "a fish out of water",
		},
		{
			id: "adapt",
			en: "adapt",
			kind: "word-family",
			definition: "to change your behaviour to suit a new situation",
			sl: "prilagoditi se",
			example:
				"International students quickly learn to adapt to new routines.",
			family: [
				{ word: "adapt", pos: "glagol" },
				{ word: "adaptation", pos: "samostalnik" },
				{ word: "adaptable", pos: "pridevnik" },
				{ word: "inflexible", pos: "nasprotje" },
			],
		},
		{
			id: "receive",
			en: "get → receive",
			kind: "register-pair",
			definition:
				"formal word for 'get', e.g. letters, money or information",
			sl: "prejeti (formalno)",
			example: "Each participant received a grant to cover living costs.",
			form: "received",
		},
	],
	steps: [
		{
			id: "beri",
			labelSl: "Beri",
			strand: "sprejemanje",
			minutes: 7,
			task: {
				type: "reading",
				id: "global-reading",
				title: "A year abroad",
				text: [
					"When the European Union launched the Erasmus programme in 1987, it was a modest experiment that allowed a few thousand university students to spend part of their studies in another country. Since then, millions of people have taken part, and the programme has expanded to include school pupils, apprentices and teachers. For many participants, a semester or a year abroad turns out to be one of the defining experiences of their lives. But what exactly do they gain, and what do they find difficult?",
					"Most former exchange students describe the first weeks as both exciting and exhausting. Even in countries that seem culturally close, everyday details can cause **culture shock**: different meal times, unfamiliar forms of politeness, or the discovery that shops close at an hour you consider absurdly early. Students who live with a **host family** often **settle in** faster, because they are drawn into local routines, whereas those in student residences may spend their free time mainly with other international students. Both arrangements have advantages, but the latter can create a comfortable bubble in which participants speak English all day and rarely use the local language.",
					"The **language barrier** is, unsurprisingly, the most frequently mentioned challenge. Yet it is also the source of the most visible progress. Students who arrive able to order only a coffee often leave able to argue, joke and **pick up** regional expressions that no textbook contains. Equally important, though harder to measure, are the less obvious skills: solving problems without help from parents, managing a budget and learning to tolerate uncertainty.",
					"Research on student mobility also paints a less positive picture. Students from wealthier families are still more likely to go abroad, partly because grants rarely cover all the costs. Others hesitate because of health issues, caring responsibilities or simply a fear of being isolated. Programmes have tried to respond by offering extra funding and shorter stays, but the gap has not disappeared.",
					"For those who do go, the effects often last long after they return. Many say the experience helped them **broaden their horizons** and see their own country from the outside, noticing both its strengths and its quirks. That may be the best argument for mobility: you do not only learn about another place; you also discover how much of what you thought was normal is, in fact, simply local.",
				].join("\n\n"),
				questions: [
					{
						id: "global-r1",
						prompt: "At first, the Erasmus programme was intended for university students.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…allowed a few thousand university students …« Kasneje se je razširil še na druge.",
					},
					{
						id: "global-r2",
						prompt: "According to the text, culture shock only happens in very distant countries.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"»Even in countries that seem culturally close …«",
					},
					{
						id: "global-r3",
						prompt: "Most Erasmus students choose to live in student residences.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Besedilo primerja obe možnosti, ne pove pa, katera je pogostejša.",
					},
					{
						id: "global-r4",
						prompt: "Grants usually cover all the costs of studying abroad.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl: "»…grants rarely cover all the costs.«",
					},
					{
						id: "global-r5",
						prompt: "What is the text mainly about?",
						options: [
							"The history of the European Union",
							"The benefits and challenges of studying abroad",
							"How to find a host family",
							"Why students should avoid residences",
						],
						answer: 1,
						explanationSl:
							"Besedilo tehta, kaj izmenjava prinese in kaj je težko.",
					},
					{
						id: "global-r6",
						prompt: "What does the writer suggest in the final sentence?",
						options: [
							"Other countries are less normal than ours.",
							"Students should not return home.",
							"Living abroad shows that many of our habits are cultural, not universal.",
							"Local customs should be abandoned.",
						],
						answer: 2,
						explanationSl:
							"Ugotoviš, da je marsikaj »normalnega« le krajevna navada.",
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
				id: "global-listening",
				recordingId: "year-abroad",
				questions: [
					{
						id: "global-l1",
						prompt: "What is the conversation mainly about?",
						options: [
							"Lucía's worries about a presentation and ideas for it",
							"Spanish recipes",
							"Finding a new flat",
							"The weather in Spain",
						],
						answer: 0,
						explanationSl:
							"Lucía je nervozna zaradi predstavitve, Callum ji pomaga najti dobro idejo.",
					},
					{
						id: "global-l2",
						prompt: "What do Lucía and Callum agree to do in the evening?",
						options: [
							"Go to a restaurant",
							"Practise the presentation over dinner",
							"Watch a film",
						],
						answer: 1,
						explanationSl:
							"»You can present while we eat« – dogovorita se za sedmo uro.",
					},
					{
						id: "global-l3",
						prompt: "According to Lucía, what time do people usually have dinner in her home country?",
						options: [
							"At about six",
							"At about seven",
							"At about nine or half past nine",
						],
						answer: 2,
						explanationSl:
							"»At home we eat at nine, half past nine.«",
					},
					{
						id: "global-l4",
						prompt: "Which Spanish words does Callum know, according to Lucía?",
						options: [
							"'Hola' and 'gracias'",
							"'Hola' and 'cerveza'",
							"'Adiós' and 'cerveza'",
						],
						answer: 1,
						explanationSl: "»You only know 'hola' and 'cerveza'.«",
					},
					{
						id: "global-l5",
						prompt: "What does Callum think of Lucía's idea to talk about food?",
						options: [
							"It is perfect.",
							"It is a bit obvious.",
							"It is too difficult.",
						],
						answer: 1,
						explanationSl: "»Bit obvious, aye.«",
					},
					{
						id: "global-l6",
						prompt: "What does Callum suggest as the main idea of the presentation?",
						options: [
							"What seems normal depends on where you grew up.",
							"Scottish weather is terrible.",
							"Spanish food is healthier.",
						],
						answer: 0,
						explanationSl:
							"»How what's normal depends on where you grew up. That's a proper presentation.«",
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
				id: "global-phrases",
				phraseIds: [
					"settle-in",
					"pick-up",
					"culture-shock",
					"broaden-your-horizons",
					"host-family",
					"language-barrier",
					"fish-out-of-water",
					"adapt",
					"receive",
				],
			},
		},
		{
			id: "vaja",
			labelSl: "Vaja",
			strand: "interakcija",
			minutes: 4,
			task: {
				type: "register",
				id: "global-register",
				items: [
					{
						id: "global-g1",
						informal: "the dorm wifi is rubbish, fix it pls",
						recipientSl: "uprava študentskega doma",
						options: [
							"the wifi is rubbish, fix it pls",
							"Dear Sir or Madam, I would like to report that the internet connection in Block B has been extremely unreliable for the past week. I would be grateful if this could be looked into.",
							"Dear Sir or Madam, your wifi is rubbish and must be fixed immediately.",
						],
						answer: 1,
						feedbackSl:
							"»I would like to report …« in »I would be grateful if this could be looked into« sta vljudna, a jasna. Tretja različica je formalna le na začetku.",
					},
					{
						id: "global-g2",
						informal: "loads of us didn't like the trip",
						recipientSl: "koordinator izmenjave (uradno poročilo)",
						options: [
							"A significant number of participants expressed dissatisfaction with the organisation of the excursion.",
							"Loads of us hated the trip, tbh.",
							"The trip was the worst thing ever.",
						],
						answer: 0,
						feedbackSl:
							"Poročilo je neosebno: »a significant number of participants« namesto »loads of us«, »expressed dissatisfaction« namesto »didn't like«.",
					},
					{
						id: "global-g3",
						informal: "can i stay another month?",
						recipientSl: "mednarodna pisarna univerze",
						options: [
							"Hey, can I stay another month?",
							"Dear Ms Campbell, I am staying another month.",
							"Dear Ms Campbell, I am writing to ask whether it would be possible to extend my exchange by one month, until the end of June.",
						],
						answer: 2,
						feedbackSl:
							"Prošnja za podaljšanje mora biti vprašanje in natančna (do kdaj). Druga različica le sporoča odločitev.",
					},
					{
						id: "global-g4",
						informal: "the buses here are way better than at home",
						recipientSl: "poročilo za fakulteto (primerjava)",
						options: [
							"The buses are way better here!!",
							"Public transport in the host city was found to be considerably more frequent and reliable than in the participants' home towns.",
							"Buses: good.",
						],
						answer: 1,
						feedbackSl:
							"V poročilu uporabimo trpnik (»was found to be«) in natančne pridevnike namesto »way better«.",
					},
					{
						id: "global-g5",
						informal: "omg i miss u, the food here is so weird",
						recipientSl: "najboljša prijateljica doma",
						options: [
							"I miss you so much! The food here is SO different – I'll tell you everything when I'm back.",
							"Dear Petra, I would like to inform you that the local cuisine differs from ours.",
							"To whom it may concern: the food is weird.",
						],
						answer: 0,
						feedbackSl:
							"Prijateljici pišemo sproščeno in toplo; uradni različici bi zveneli kot parodija.",
					},
					{
						id: "global-g6",
						informal: "your rules are kinda unfair",
						recipientSl: "lastnik stanovanja",
						options: [
							"Your rules are kinda unfair, man.",
							"Dear Mr Reid, I would like to raise a concern about the new rule on overnight guests, which seems rather strict. Would you be willing to discuss it?",
							"Dear Mr Reid, your rules are unfair and I won't follow them.",
						],
						answer: 1,
						feedbackSl:
							"»Raise a concern« in »rather strict« omilita kritiko, vprašanje pa odpre pogovor namesto spora.",
					},
					{
						id: "global-g7",
						informal: "we should totally do more stuff with locals",
						recipientSl: "priporočilo v uradnem poročilu",
						options: [
							"We should totally do more stuff with locals!",
							"Locals, more stuff, please.",
							"It is recommended that future programmes include more activities with local students.",
						],
						answer: 2,
						feedbackSl:
							"»It is recommended that …« je tipična neosebna formulacija priporočila v poročilu.",
					},
					{
						id: "global-g8",
						informal: "sorry i missed the meeting, overslept",
						recipientSl: "mentor na univerzi",
						options: [
							"Dear Dr Ross, I apologise for missing this morning's meeting. Would it be possible to arrange another time this week?",
							"sorry, overslept lol",
							"Dear Dr Ross, I overslept, so I didn't come.",
						],
						answer: 0,
						feedbackSl:
							"Opravičilo in predlog novega termina pokažeta odgovornost; podrobnosti o zaspanju niso potrebne.",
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
				id: "global-mediation",
				reader: "mama, ki jo skrbi tvoj prihod v tujino",
				source: "WELCOME TO GLASGOW – ARRIVAL INFORMATION\n\nDear incoming exchange students, we look forward to meeting you. Our student volunteers will be waiting at Glasgow Airport from 9 a.m. to 9 p.m. on 15 and 16 September; look for the purple T-shirts. If you arrive outside these times, please take the airport bus to the city centre and go directly to your residence, where the reception is open 24 hours a day. All students must register with a local doctor during their first two weeks. Emergency contact numbers are printed on the back of your student card. The welcome party on 18 September is optional but highly recommended.",
				questions: [
					{
						id: "global-m1",
						prompt: "Katera razlaga je za mamo najboljša?",
						options: [
							"Mami, welcome email pravi, da me čakajo purple T-shirts.",
							"Mami, 15. in 16. septembra me bodo na letališču v Glasgowu od 9. do 21. ure čakali študentje prostovoljci. Če pridem kasneje, grem z avtobusom do študentskega doma, kjer je recepcija odprta ves čas.",
							"Mami, univerza bo vse študente pobrala doma v Sloveniji.",
						],
						answer: 1,
						explanationSl:
							"Druga razlaga je točna in pomirjujoča, saj pove, kaj se zgodi v obeh primerih.",
					},
					{
						id: "global-m2",
						prompt: "Katero informacijo mora mama nujno izvedeti?",
						options: [
							"Da prostovoljci nosijo vijolične majice.",
							"Da je pozdravna zabava 18. septembra.",
							"Da je recepcija študentskega doma odprta 24 ur na dan, zato lahko pridem tudi ponoči.",
						],
						answer: 2,
						explanationSl:
							"Mamo skrbi prihod, zato je ključno, da ne boš ostal(a) pred zaprtimi vrati.",
					},
					{
						id: "global-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da je pozdravna zabava 18. septembra.",
							"Da se moraš v dveh tednih prijaviti pri zdravniku.",
							"Da so številke za nujne primere na hrbtni strani študentske izkaznice.",
						],
						answer: 0,
						explanationSl:
							"Neobvezna zabava mame ne pomiri; zdravnik in nujne številke pa jo.",
					},
				],
			},
		},
		{
			id: "pisi",
			labelSl: "Piši",
			strand: "tvorjenje",
			minutes: 25,
			optional: true,
			task: {
				type: "writing",
				id: "global-writing",
				genre: "report",
				promptSl:
					"Po izmenjavi te koordinator prosi za kratko poročilo za prihodnje udeležence. Napiši poročilo z razdelki: namen, bivanje, jezik in kultura, priporočila.",
				minWords: 220,
				maxWords: 260,
				usePhraseIds: [
					"settle-in",
					"culture-shock",
					"host-family",
					"language-barrier",
					"receive",
				],
			},
		},
	],
};
