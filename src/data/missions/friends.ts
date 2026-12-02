import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const friendsMission: Mission = {
	id: "friends",
	order: 2,
	band: "B1",
	themeSl: "Domače okolje, družina, prijatelji",
	title: "Friends online and offline",
	icon: openmoji("1F91D"),
	phrases: [
		{
			id: "keep-in-touch",
			en: "keep in touch (with sb)",
			kind: "collocation",
			definition: "to continue to contact someone you don't see often",
			sl: "ostati v stiku s kom",
			example: "We moved away, but we still keep in touch online.",
			form: "keep in touch",
		},
		{
			id: "get-on-with",
			en: "get on with (sb)",
			kind: "phrasal-verb",
			definition: "to have a friendly relationship with someone",
			sl: "dobro se razumeti s kom",
			example: "I get on with my sister much better now.",
			form: "get on with",
		},
		{
			id: "fall-out-with",
			en: "fall out with (sb)",
			kind: "phrasal-verb",
			definition: "to stop being friends with someone after an argument",
			sl: "skregati se s kom",
			example: "Tom fell out with his best friend over a silly joke.",
			form: "fell out with",
		},
		{
			id: "make-friends",
			en: "make friends",
			kind: "collocation",
			definition: "to start a friendship with someone",
			sl: "skleniti prijateljstvo, najti prijatelje",
			example: "It's easier to make friends when you share a hobby.",
		},
		{
			id: "close-friend",
			en: "close friend",
			kind: "collocation",
			definition: "a friend you know very well and trust",
			sl: "dober prijatelj, bližnja prijateljica",
			example: "Only my close friends know about my plans.",
			form: "close friends",
		},
		{
			id: "face-to-face",
			en: "face to face",
			kind: "collocation",
			definition: "meeting in person, not by phone or online",
			sl: "v živo, iz oči v oči",
			example: "Some problems are easier to solve face to face.",
		},
		{
			id: "same-wavelength",
			en: "be on the same wavelength",
			kind: "idiom",
			definition:
				"to think in a similar way and understand each other easily",
			sl: "biti na isti valovni dolžini",
			example: "We're on the same wavelength, so we rarely argue.",
			form: "on the same wavelength",
		},
		{
			id: "friend",
			en: "friend",
			kind: "word-family",
			definition: "a person you know well and like",
			sl: "prijatelj, prijateljica",
			example:
				"A good friend tells you the truth, even when it's hard to hear.",
			family: [
				{ word: "befriend", pos: "glagol" },
				{ word: "friendship", pos: "samostalnik" },
				{ word: "friendly", pos: "pridevnik" },
				{ word: "unfriendly", pos: "nasprotje" },
			],
		},
		{
			id: "request",
			en: "ask for → request",
			kind: "register-pair",
			definition:
				"formal way to ask for something politely or officially",
			sl: "zaprositi (za kaj), prošnja (formalno)",
			example: "I would like to request a copy of the timetable.",
			form: "request",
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
				id: "friends-reading",
				title: "Friends online and offline",
				text: [
					'Sixteen-year-old Luka has two groups of friends. One group lives in his town. The other lives in his phone. "I met most of my online friends through a game," he explains. "We talk almost every evening, but I\'ve never met them **face to face**."',
					"For many teenagers today, this is completely normal. Online, it is easy to **make friends** with people who like the same music or games as you, even if they live in another country. Apps also help us **keep in touch** with friends who have moved away.",
					'But are online friends real friends? Luka thinks some of them are. "When my grandfather was ill, one of them sent me a message every day. That meant a lot." Still, he admits that it is different with his **close friends** at home. "With them I can just sit in silence. Online, if you stop typing, the conversation is over."',
					'Online friendships can also end very quickly. Last year Luka **fell out with** another player because of a misunderstanding in a group chat. "If we\'d talked in person, I think we could have fixed it in five minutes."',
					"His advice is simple: enjoy both kinds of friendship, but don't forget that a message can never replace a real hug.",
				].join("\n\n"),
				questions: [
					{
						id: "friends-r1",
						prompt: "Luka met most of his online friends while playing a game.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»I met most of my online friends through a game.«",
					},
					{
						id: "friends-r2",
						prompt: "Luka has met all of his online friends in person.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl: "»I've never met them face to face.«",
					},
					{
						id: "friends-r3",
						prompt: "Most of Luka's online friends live in other countries.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Besedilo pravi le na splošno, da so lahko spletni prijatelji iz drugih držav. Za Lukove prijatelje tega ne pove.",
					},
					{
						id: "friends-r4",
						prompt: "An online friend supported Luka when someone in his family was ill.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"Ko je bil dedek bolan, mu je prijatelj vsak dan poslal sporočilo.",
					},
					{
						id: "friends-r5",
						prompt: "What is the text mainly about?",
						options: [
							"Why online games are dangerous",
							"Both the good sides and the limits of online friendship",
							"How to make friends at a new school",
							"Luka's relationship with his grandfather",
						],
						answer: 1,
						explanationSl:
							"Besedilo pokaže, kaj nam dajo spletni prijatelji in česa ne morejo nadomestiti.",
					},
					{
						id: "friends-r6",
						prompt: "Why does Luka mention the group chat?",
						options: [
							"To explain how he met his online friends",
							"To complain about the game",
							"To show that misunderstandings are harder to fix online",
							"To show that he prefers online friends",
						],
						answer: 2,
						explanationSl:
							"Pravi, da bi nesporazum v živo rešili v petih minutah, na spletu pa se je prijateljstvo končalo.",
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
				id: "friends-phrases",
				phraseIds: [
					"keep-in-touch",
					"get-on-with",
					"fall-out-with",
					"make-friends",
					"close-friend",
					"face-to-face",
					"same-wavelength",
					"friend",
					"request",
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
				id: "friends-register",
				items: [
					{
						id: "friends-g1",
						informal:
							"hey, can u send me the stuff from today? thx",
						recipientSl: "razredničarka",
						options: [
							"Hi! Send me today's stuff, OK? Thanks!",
							"Dear Ms Kos, could you please send me the materials from today's lesson? Thank you, Luka",
							"Dear Madam, I demand the materials from today immediately.",
						],
						answer: 1,
						feedbackSl:
							"»Could you please …« je vljudna prošnja, »materials« pa je primernejše kot »stuff«. Prva je preveč sproščena, tretja zveni ukazovalno.",
					},
					{
						id: "friends-g2",
						informal: "sorry cant come tmrw, im sick",
						recipientSl: "trener",
						options: [
							"Hi Coach, sorry, I can't come to training tomorrow because I'm ill. See you next week!",
							"Dear Sir or Madam, I regret to inform you that I shall be unable to attend.",
							"cant come lol",
						],
						answer: 0,
						feedbackSl:
							"Trenerja poznaš, zato je dovolj vljudno, a sproščeno sporočilo. Druga različica je pretirano uradna, tretja je nevljudna.",
					},
					{
						id: "friends-g3",
						informal: "wanna come to my party sat?",
						recipientSl: "nova sošolka, ki je še ne poznaš dobro",
						options: [
							"Dear Ana, I would be honoured by your presence at my celebration.",
							"party sat. come.",
							"Hi Ana! I'm having a party on Saturday. Would you like to come?",
						],
						answer: 2,
						feedbackSl:
							"Prijazno in jasno: »Would you like to come?« je vljudno povabilo. Prva različica je kot uradno vabilo, druga je preveč skopa.",
					},
					{
						id: "friends-g4",
						informal: "what time's the match?",
						recipientSl: "organizator turnirja (uradni e-naslov)",
						options: [
							"Hi! What time's the match? Cheers",
							"Dear Sir or Madam, could you tell me what time the final match starts on Sunday? Kind regards, Nina Novak",
							"Tell me the match time now.",
						],
						answer: 1,
						feedbackSl:
							"Ko ne poznaš naslovnika, začneš z »Dear Sir or Madam« in končaš s »Kind regards«. Zadnja različica je ukaz.",
					},
					{
						id: "friends-g5",
						informal: "i lost my phone in ur bus yesterday!!",
						recipientSl: "avtobusno podjetje",
						options: [
							"OMG I lost my phone on ur bus, pls find it!!",
							"Hey guys, any phones on bus 6? Mine's gone.",
							"Dear Sir or Madam, I am writing to report that I left my phone on bus number 6 yesterday afternoon. Could you let me know if it has been found?",
						],
						answer: 2,
						feedbackSl:
							"»I am writing to report …« jasno pove namen. Dodaj podrobnosti (katera linija, kdaj). Prvi dve sta za prijatelje.",
					},
					{
						id: "friends-g6",
						informal: "thx for the present, its awesome",
						recipientSl: "teta, ki živi v Londonu",
						options: [
							"Dear Aunt Sarah, thank you so much for the lovely book. I've already started reading it! Love, Eva",
							"Dear Madam, I acknowledge receipt of your gift.",
							"thx 4 the present",
						],
						answer: 0,
						feedbackSl:
							"Sorodnici pišemo toplo in osebno: »Love« na koncu je primeren. Druga različica je hladna in uradna, tretja preveč skrajšana.",
					},
					{
						id: "friends-g7",
						informal: "can i hand in my essay on monday instead?",
						recipientSl: "profesor angleščine",
						options: [
							"Hi sir, essay Monday ok?",
							"Dear Mr Brown, I will hand in my essay on Monday.",
							"Dear Mr Brown, would it be possible to hand in my essay on Monday instead of Friday? I was ill this week. Best regards, Jan",
						],
						answer: 2,
						feedbackSl:
							"»Would it be possible …?« vljudno prosi za dovoljenje in pove razlog. Druga različica ne prosi, ampak sporoča odločitev.",
					},
					{
						id: "friends-g8",
						informal: "u still got my charger?",
						recipientSl: "najboljši prijatelj",
						options: [
							"Dear Mark, I would be grateful if you could return my charger.",
							"Hey, have you still got my charger? I need it tomorrow!",
							"Dear Sir, please return the charger at your earliest convenience.",
						],
						answer: 1,
						feedbackSl:
							"Najboljšemu prijatelju pišemo sproščeno, a pazi na črkovanje: »you«, ne »u«. Ostali dve sta za uradne naslovnike.",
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
				id: "friends-mediation",
				reader: "mama",
				source: "MEETING AN ONLINE FRIEND? STAY SAFE\n\nMaking friends online can be great, but meeting someone for the first time needs a bit of planning. Always meet in a busy public place, such as a café or a shopping centre, and never at someone's home. Tell a parent or another adult where you are going, who you are meeting and when you will be back. Arrange your own transport so that you can leave whenever you want, and keep your phone charged. If the person looks different from their photos or makes you feel uncomfortable, it's fine to leave. A real friend will understand.",
				questions: [
					{
						id: "friends-m1",
						prompt: "Katera razlaga je za mamo najboljša?",
						options: [
							"Mami, ne skrbi, tukaj piše, da je online friends meeting čisto safe.",
							"Mami, piše, da se s prijatelji s spleta nikoli ne smemo srečati.",
							"Mami, tukaj piše, da se s prijateljem s spleta dobiš na javnem mestu, poveš odraslemu, kam greš, in lahko kadar koli odideš. Tako bom naredil(a).",
						],
						answer: 2,
						explanationSl:
							"Dobra razlaga povzame bistvene nasvete v slovenščini. Prva je napol angleška in zavajajoča, druga je napačna.",
					},
					{
						id: "friends-m2",
						prompt: "Katero informacijo mora mama nujno izvedeti?",
						options: [
							"Da odrasli ve, kam greš, s kom in kdaj se vrneš.",
							"Da se lahko dobiš v nakupovalnem središču.",
							"Da prijateljstva na spletu znajo biti super.",
						],
						answer: 0,
						explanationSl:
							"Za mamo je najpomembneje, da ve, kje si in s kom.",
					},
					{
						id: "friends-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da se nikoli ne dobiš pri nekom doma.",
							"Da je sklepanje prijateljstev na spletu lahko super.",
							"Da sam(a) poskrbiš za prevoz.",
						],
						answer: 1,
						explanationSl:
							"Uvodni stavek je le splošen uvod; varnostni nasveti so pomembnejši.",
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
				id: "friends-writing",
				genre: "informalEmail",
				promptSl:
					"Prijatelj iz tujine, ki ga poznaš prek spleta, ti piše, da se je skregal z najboljšim prijateljem. Odgovori mu: pokaži razumevanje, deli podobno izkušnjo in mu svetuj, kaj naj naredi.",
				minWords: 120,
				maxWords: 150,
				usePhraseIds: [
					"fall-out-with",
					"get-on-with",
					"face-to-face",
					"keep-in-touch",
					"close-friend",
				],
			},
		},
	],
};
