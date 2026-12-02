import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const healthMission: Mission = {
	id: "health",
	order: 3,
	band: "B1",
	themeSl: "Zdrav način življenja",
	title: "Screens and sleep",
	icon: openmoji("1F6CC"),
	phrases: [
		{
			id: "get-enough-sleep",
			en: "get enough sleep",
			kind: "collocation",
			definition: "to sleep as many hours as your body needs",
			sl: "dovolj spati",
			example:
				"Teenagers who get enough sleep concentrate better at school.",
		},
		{
			id: "stay-up",
			en: "stay up (late)",
			kind: "phrasal-verb",
			definition: "to go to bed later than usual",
			sl: "ostati pokonci (pozno v noč)",
			example: "I stayed up until two watching a series.",
			form: "stayed up",
		},
		{
			id: "wind-down",
			en: "wind down",
			kind: "phrasal-verb",
			definition: "to relax and become calm after a busy time",
			sl: "umiriti se, sprostiti se",
			example: "Reading helps me wind down before bed.",
		},
		{
			id: "screen-time",
			en: "screen time",
			kind: "collocation",
			definition: "time spent looking at a phone, computer or TV",
			sl: "čas pred zasloni",
			example: "My parents want me to reduce my screen time.",
		},
		{
			id: "healthy-habit",
			en: "healthy habit",
			kind: "collocation",
			definition: "something good for you that you do regularly",
			sl: "zdrava navada",
			example:
				"Drinking water in the morning is one of my healthy habits.",
			form: "healthy habits",
		},
		{
			id: "lack-of-sleep",
			en: "lack of sleep",
			kind: "collocation",
			definition: "a situation in which you do not sleep enough",
			sl: "pomanjkanje spanja",
			example: "Lack of sleep can make you moody and forgetful.",
		},
		{
			id: "out-like-a-light",
			en: "be out like a light",
			kind: "idiom",
			definition: "to fall asleep very quickly",
			sl: "zaspati kot ubit, takoj zaspati",
			example: "After the hike I was out like a light.",
			form: "out like a light",
		},
		{
			id: "health",
			en: "health",
			kind: "word-family",
			definition: "the condition of your body and mind",
			sl: "zdravje",
			example: "Sleep is just as important for your health as food.",
			family: [
				{ word: "health", pos: "samostalnik" },
				{ word: "healthy", pos: "pridevnik" },
				{ word: "healthily", pos: "prislov" },
				{ word: "unhealthy", pos: "nasprotje" },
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
				id: "health-reading",
				title: "Screens and sleep",
				text: [
					"Do you check your phone in bed? If so, you are not alone. Many surveys show that most teenagers use a screen in the hour before they go to sleep. The problem is that this habit can make it harder to **get enough sleep**.",
					"There are two main reasons. First, games, videos and messages keep your brain busy, so it is difficult to **wind down**. One more episode quickly becomes three, and suddenly it is after midnight. Second, the bright light from screens tells your body that it is still daytime. As a result, you may feel awake even when you are tired.",
					"Teenagers need about eight to ten hours of sleep a night, but many get much less. A **lack of sleep** affects more than your mood. It can make it harder to concentrate, remember new information and even react quickly when you are riding a bike.",
					"The good news is that small changes help. Try to reduce your **screen time** in the evening and leave your phone outside your bedroom, or at least across the room. Read a paper book, listen to quiet music or take a warm shower instead. These **healthy habits** may feel strange at first, but after a week many people find that they fall asleep faster.",
				].join("\n\n"),
				questions: [
					{
						id: "health-r1",
						prompt: "According to the text, using a screen before bed is unusual among teenagers.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"Ravno nasprotno: večina najstnikov uporablja zaslon uro pred spanjem.",
					},
					{
						id: "health-r2",
						prompt: "Bright light from screens can make your body think it is still day.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»The bright light from screens tells your body that it is still daytime.«",
					},
					{
						id: "health-r3",
						prompt: "Not sleeping enough can affect how quickly you react.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"Besedilo omeni reakcijo pri vožnji s kolesom.",
					},
					{
						id: "health-r4",
						prompt: "Paper books are more popular than e-books among teenagers.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Papirne knjige so le predlog za večer. O priljubljenosti besedilo ne govori.",
					},
					{
						id: "health-r5",
						prompt: "What is the purpose of the text?",
						options: [
							"To warn teenagers about riding bikes",
							"To compare how people sleep in different countries",
							"To explain why screens affect sleep and suggest changes",
							"To advertise a sleep app",
						],
						answer: 2,
						explanationSl:
							"Besedilo najprej razloži vzroke, nato predlaga majhne spremembe.",
					},
					{
						id: "health-r6",
						prompt: "What does the writer suggest about the new habits?",
						options: [
							"They work immediately for everyone.",
							"They take some time to get used to.",
							"They are only for people with sleep problems.",
							"They cost more than a new phone.",
						],
						answer: 1,
						explanationSl:
							"»They may feel strange at first, but after a week …« – navaditi se moramo.",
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
				id: "health-listening",
				recordingId: "health-radio",
				questions: [
					{
						id: "health-l1",
						prompt: "What is the interview mainly about?",
						options: [
							"Why teenagers sleep late and how they can sleep better",
							"Why school should start earlier",
							"Which phones are best for teenagers",
							"How a radio programme is made",
						],
						answer: 0,
						explanationSl:
							"Pogovor razloži, zakaj najstniki pozno zaspijo, in predlaga spremembe.",
					},
					{
						id: "health-l2",
						prompt: "What kind of advice does Dr Nair give at the end?",
						options: [
							"Change all your habits in one week.",
							"Stop using phones completely.",
							"Start with one small change.",
						],
						answer: 2,
						explanationSl:
							"»Don't try to change everything at once. Start with one thing.«",
					},
					{
						id: "health-l3",
						prompt: "How many students took part in Dr Nair's study?",
						options: ["20", "120", "200", "2,000"],
						answer: 2,
						explanationSl: "»We asked two hundred students …«",
					},
					{
						id: "health-l4",
						prompt: "Where does Dr Nair suggest charging your phone?",
						options: [
							"Next to the bed",
							"In the kitchen",
							"At school",
							"In the bathroom",
						],
						answer: 1,
						explanationSl:
							"»Charge your phone in the kitchen. That's it.«",
					},
					{
						id: "health-l5",
						prompt: "What does Dr Nair think about teenagers feeling sleepy in the morning?",
						options: [
							"It is a natural change in the body, not laziness.",
							"It is caused only by phones.",
							"It is a sign of illness.",
						],
						answer: 0,
						explanationSl:
							"»No, not at all. Actually, it's biology.« Telesna ura se v najstniških letih premakne.",
					},
					{
						id: "health-l6",
						prompt: "What surprised Dr Nair most about the study?",
						options: [
							"That the students agreed to take part",
							"That the students fell asleep twenty minutes earlier",
							"That the students felt calmer in the mornings",
						],
						answer: 2,
						explanationSl:
							"»…which, honestly, surprised me more than the numbers.«",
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
				id: "health-phrases",
				phraseIds: [
					"get-enough-sleep",
					"stay-up",
					"wind-down",
					"screen-time",
					"healthy-habit",
					"lack-of-sleep",
					"out-like-a-light",
					"health",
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
				id: "health-linkers",
				items: [
					{
						id: "health-k1",
						prompt: "I was very tired, ___ I went to bed early.",
						options: ["so", "because", "although"],
						answer: 0,
						explanationSl:
							"»So« uvaja posledico: utrujenost → zgodnji odhod v posteljo.",
					},
					{
						id: "health-k2",
						prompt: "___ I was tired, I stayed up to finish the film.",
						options: ["Because", "Although", "So"],
						answer: 1,
						explanationSl:
							"»Although« izraža nasprotje: kljub utrujenosti je ostal pokonci.",
					},
					{
						id: "health-k3",
						prompt: "She can't sleep ___ she drinks coffee in the evening.",
						options: ["so", "although", "because"],
						answer: 2,
						explanationSl:
							"»Because« uvaja vzrok: kava je razlog, da ne more spati.",
					},
					{
						id: "health-k4",
						prompt: "Screens keep your brain busy. ___, they produce bright light.",
						options: ["However", "In addition", "Unless"],
						answer: 1,
						explanationSl:
							"»In addition« doda še en razlog, ki gre v isto smer.",
					},
					{
						id: "health-k5",
						prompt: "Many teenagers know they need more sleep. ___, they still use their phones late at night.",
						options: ["However", "Because", "So"],
						answer: 0,
						explanationSl:
							"»However« (vendar) poveže dve nasprotni misli; za njim pišemo vejico.",
					},
					{
						id: "health-k6",
						prompt: "You won't feel rested ___ you get at least eight hours of sleep.",
						options: ["because", "unless", "so"],
						answer: 1,
						explanationSl:
							"»Unless« pomeni »razen če«: počitka ne bo, razen če spiš vsaj osem ur.",
					},
					{
						id: "health-k7",
						prompt: "He started charging his phone in the kitchen. ___, he fell asleep much faster.",
						options: ["Although", "As a result", "Despite"],
						answer: 1,
						explanationSl:
							"»As a result« uvaja posledico prejšnjega dejanja.",
					},
					{
						id: "health-k8",
						prompt: "___ feeling sleepy, she finished her homework.",
						options: ["Although", "Because", "Despite"],
						answer: 2,
						explanationSl:
							"Za »despite« sledi samostalnik ali -ing oblika (despite feeling), za »although« pa cel stavek.",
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
				id: "health-mediation",
				reader: "oče",
				source: "SLEEP WEEK – NEXT MONDAY TO FRIDAY\n\nHow much do you really sleep? Next week our school is taking part in Sleep Week. Every student will receive a simple sleep diary to fill in for five nights. On Wednesday at 6 p.m., a sleep researcher from the university will give a talk for students and parents in the school hall. Entry is free and no registration is needed. On Friday, the first lesson will start at 9 a.m. instead of 8 a.m., so everyone can sleep a little longer. Please hand in your sleep diary to your class teacher by the end of the week. All results will be anonymous.",
				questions: [
					{
						id: "health-m1",
						prompt: "Katera razlaga je za očeta najboljša?",
						options: [
							"Oči, naslednji teden je Sleep Week in moram fill in a diary.",
							"Oči, naslednji teden imamo teden spanja: pet noči bom pisal(a) dnevnik spanja, v sredo ob 18. uri je v šoli predavanje za učence in starše, v petek pa se pouk začne ob devetih.",
							"Oči, naslednji teden ni pouka, ker bomo vsi spali.",
						],
						answer: 1,
						explanationSl:
							"Razlaga je v slovenščini in vsebuje, kaj se dogaja in kdaj.",
					},
					{
						id: "health-m2",
						prompt: "Katero informacijo mora oče nujno izvedeti?",
						options: [
							"Da bodo rezultati anonimni.",
							"Da se v petek pouk začne ob 9. uri namesto ob 8.",
							"Da dnevnik oddaš razredniku.",
						],
						answer: 1,
						explanationSl:
							"Kasnejši začetek pouka vpliva na jutro cele družine.",
					},
					{
						id: "health-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da dnevnik spanja oddaš razredniku do konca tedna.",
							"Da je predavanje brezplačno.",
							"Da je predavanje namenjeno tudi staršem.",
						],
						answer: 0,
						explanationSl:
							"Oddaja dnevnika je tvoja naloga; očetu to ni pomembno. Brezplačno predavanje za starše pa ga zanima.",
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
				id: "health-writing",
				genre: "article",
				promptSl:
					"Šolski e-časopis išče članke za rubriko Zdravje. Napiši članek z naslovom »Phone or sleep?«: opiši težavo, deli svojo izkušnjo in predlagaj tri preproste nasvete.",
				minWords: 150,
				maxWords: 180,
				usePhraseIds: [
					"get-enough-sleep",
					"wind-down",
					"screen-time",
					"healthy-habit",
					"lack-of-sleep",
				],
			},
		},
	],
};
