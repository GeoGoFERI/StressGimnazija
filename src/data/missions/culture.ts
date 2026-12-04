import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const cultureMission: Mission = {
	id: "culture",
	order: 10,
	band: "C1",
	themeSl: "Kultura",
	title: "Why we still read",
	icon: openmoji("1F4DA"),
	phrases: [
		{
			id: "gripping-plot",
			en: "gripping plot",
			kind: "collocation",
			definition: "a story that holds your attention completely",
			sl: "napeta zgodba, napet zaplet",
			example: "The novel has a gripping plot and memorable characters.",
		},
		{
			id: "lose-yourself-in",
			en: "lose yourself in (sth)",
			kind: "collocation",
			definition:
				"to become so involved in something that you forget everything else",
			sl: "potopiti se v kaj",
			example: "It's wonderful to lose yourself in a good novel.",
			form: "lose yourself in",
		},
		{
			id: "attention-span",
			en: "attention span",
			kind: "collocation",
			definition: "the length of time you can concentrate on something",
			sl: "sposobnost ohranjanja pozornosti",
			example:
				"Some people believe that short videos shorten our attention span.",
		},
		{
			id: "critically-acclaimed",
			en: "critically acclaimed",
			kind: "collocation",
			definition: "praised by critics and experts",
			sl: "hvaljen med kritiki",
			example:
				"Her critically acclaimed debut was translated into twenty languages.",
		},
		{
			id: "dip-into",
			en: "dip into (sth)",
			kind: "phrasal-verb",
			definition: "to read short parts of a book, not the whole thing",
			sl: "prelistati, brati po kosih",
			example: "I like to dip into poetry collections before bed.",
			form: "dip into",
		},
		{
			id: "come-across",
			en: "come across (sth)",
			kind: "phrasal-verb",
			definition: "to find something by chance",
			sl: "naleteti na kaj",
			example: "I came across this novel in a second-hand bookshop.",
			form: "came across",
		},
		{
			id: "judge-a-book",
			en: "judge a book by its cover",
			kind: "idiom",
			definition: "to form an opinion based only on how something looks",
			sl: "soditi po videzu",
			example:
				"Don't judge a book by its cover – the story is far better than the title suggests.",
		},
		{
			id: "imagine",
			en: "imagine",
			kind: "word-family",
			definition: "to form a picture of something in your mind",
			sl: "predstavljati si",
			example: "Reading lets you imagine places you have never visited.",
			family: [
				{ word: "imagine", pos: "glagol" },
				{ word: "imagination", pos: "samostalnik" },
				{ word: "imaginative", pos: "pridevnik" },
				{ word: "unimaginative", pos: "nasprotje" },
			],
		},
		{
			id: "consider",
			en: "think about → consider",
			kind: "register-pair",
			definition: "formal word for 'think carefully about'",
			sl: "razmisliti o, upoštevati (formalno)",
			example:
				"Readers should consider the historical context of the novel.",
			form: "consider",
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
				id: "culture-reading",
				title: "Why we still read",
				text: [
					"Every few years, someone announces the death of reading. First it was television that would empty the libraries, then the internet, and more recently the endless stream of short videos that, we are told, has destroyed young people's **attention span**. Yet the evidence is more complicated. In many countries printed books still sell well, libraries have reinvented themselves as community spaces, and online communities devoted to recommending novels have turned little-known titles into bestsellers almost overnight.",
					"So why do people keep reading in a world full of faster entertainment? One answer is that reading offers an experience that is difficult to find elsewhere. When you **lose yourself in** a novel, you are not simply consuming a story; you are building it. The writer provides the words, but the faces, voices and landscapes are produced by your own imagination. A film can show you a storm; a good book makes you feel that you have walked through it.",
					"Psychologists have also suggested that fiction may train our ability to understand other people. Following a character's thoughts for three hundred pages means seeing the world from a perspective that is not your own, which may explain why so many readers say that a particular book changed the way they think. It would be naive to claim that reading automatically makes people kinder, but it certainly gives them the chance to practise empathy in a safe space.",
					"Of course, not all reading is deep reading. Many of us **dip into** books on our phones, skim articles and abandon novels halfway through. That is not necessarily a problem. Readers who **come across** a **gripping plot** by chance, on a friend's shelf or in a video recommendation, often discover authors they would never have chosen on their own. Even a **critically acclaimed** classic was once just a book that somebody decided to open.",
					"Perhaps the most convincing reason why reading survives is the simplest: it is one of the few activities that allow us to be alone and connected at the same time. A book asks for nothing except attention, and in return it offers other lives, other centuries and other ways of seeing. In an age of constant noise, that may be more valuable than ever.",
				].join("\n\n"),
				questions: [
					{
						id: "culture-r1",
						prompt: "The writer agrees that short videos have destroyed young people's ability to concentrate.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"»…we are told« in »the evidence is more complicated« kažeta, da avtor s tem ne soglaša.",
					},
					{
						id: "culture-r2",
						prompt: "According to the writer, readers create part of the story in their own minds.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…the faces, voices and landscapes are produced by your own imagination.«",
					},
					{
						id: "culture-r3",
						prompt: "Online book communities were started by publishers.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Kdo je ustanovil spletne bralne skupnosti, besedilo ne pove.",
					},
					{
						id: "culture-r4",
						prompt: "The writer believes that skimming and abandoning books is always harmful.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl: "»That is not necessarily a problem.«",
					},
					{
						id: "culture-r5",
						prompt: "What is the main purpose of the text?",
						options: [
							"To prove that printed books outsell e-books",
							"To explain why reading continues to matter despite new media",
							"To criticise people who watch short videos",
							"To recommend a list of classic novels",
						],
						answer: 1,
						explanationSl:
							"Avtor navaja več razlogov, zakaj branje preživi kljub novim medijem.",
					},
					{
						id: "culture-r6",
						prompt: 'What does the writer mean by "alone and connected at the same time"?',
						options: [
							"People read best in groups.",
							"Reading is private, yet it links us to other lives and experiences.",
							"Online book clubs can replace real friendships.",
							"Readers prefer to read in public places.",
						],
						answer: 1,
						explanationSl:
							"Bralec je sam, a prek knjige spozna »other lives, other centuries«.",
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
				id: "culture-phrases",
				phraseIds: [
					"gripping-plot",
					"lose-yourself-in",
					"attention-span",
					"critically-acclaimed",
					"dip-into",
					"come-across",
					"judge-a-book",
					"imagine",
					"consider",
				],
			},
		},
		{
			id: "vaja",
			labelSl: "Vaja",
			strand: "jezik",
			minutes: 4,
			task: {
				type: "linkers",
				id: "culture-linkers",
				items: [
					{
						id: "culture-k1",
						prompt: "___ the rise of e-readers, printed books remain popular.",
						options: ["Although", "Despite", "However"],
						answer: 1,
						explanationSl:
							"Za »despite« sledi samostalniška zveza (the rise of …); »although« bi potreboval cel stavek.",
					},
					{
						id: "culture-k2",
						prompt: "The novel is very long; ___, it is never boring.",
						options: ["nonetheless", "whereas", "hence"],
						answer: 0,
						explanationSl:
							"»Nonetheless« (kljub temu) izraža nasprotje med dolžino in zanimivostjo.",
					},
					{
						id: "culture-k3",
						prompt: "The ending is predictable, ___ beautifully written.",
						options: ["despite", "albeit", "whereas"],
						answer: 1,
						explanationSl:
							"»Albeit« (čeprav) doda omejitev pridevniku ali prislovu brez celega stavka.",
					},
					{
						id: "culture-k4",
						prompt: "___ that most students read on screens, the library now lends e-readers.",
						options: ["Despite", "Owing", "Given"],
						answer: 2,
						explanationSl:
							"»Given that« (glede na to, da) uvaja okoliščino, ki pojasni odločitev.",
					},
					{
						id: "culture-k5",
						prompt: "Many teenagers rarely read novels, ___ classic poetry.",
						options: ["let alone", "as well as", "not to mention"],
						answer: 0,
						explanationSl:
							"»Let alone« (kaj šele) uporabimo po nikalni ali omejujoči trditvi.",
					},
					{
						id: "culture-k6",
						prompt: "The author uses very short chapters, ___ keeping readers turning the pages.",
						options: ["whereby", "thereby", "whereas"],
						answer: 1,
						explanationSl:
							"»Thereby« + -ing pove, kakšen je učinek prejšnjega dejanja.",
					},
					{
						id: "culture-k7",
						prompt: "The film is faithful to the book ___ the main characters are concerned.",
						options: ["as long as", "as soon as", "as far as"],
						answer: 2,
						explanationSl:
							"»As far as … is/are concerned« (kar zadeva …) omeji trditev na en vidik.",
					},
					{
						id: "culture-k8",
						prompt: "You need to finish the book by Friday; ___, you won't be able to join the discussion.",
						options: ["otherwise", "moreover", "likewise"],
						answer: 0,
						explanationSl:
							"»Otherwise« (sicer) pove, kaj se zgodi, če pogoj ni izpolnjen.",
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
				id: "culture-mediation",
				reader: "soseda, upokojena knjižničarka, ki ne zna angleško",
				source: "SILENT BOOK CLUB – EVERY FIRST SUNDAY\n\nLove reading but hate book clubs that feel like homework? Join our Silent Book Club. There is no assigned book, no discussion questions and no pressure. Simply bring whatever you are reading, order a drink and enjoy an hour of quiet reading in good company. After the reading hour, those who wish can stay and chat about their books; others are free to leave. Meetings take place on the first Sunday of every month from 4 to 6 p.m. in the upstairs room of the Riverside Café. Entry is free, but please buy at least one drink to support the café. Books in any language are welcome.",
				questions: [
					{
						id: "culture-m1",
						prompt: "Katera razlaga je za sosedo najboljša?",
						options: [
							"To je Silent Book Club, prineseš book in bereš.",
							"V kavarni Riverside je vsako prvo nedeljo v mesecu od 16. do 18. ure tihi bralni klub: prineseš svojo knjigo, uro bereš v tišini, nato se lahko pogovarjaš ali greš. Vstop je prost, kupiš le pijačo.",
							"V knjižnici bo vsako nedeljo obvezna razprava o izbrani knjigi.",
						],
						answer: 1,
						explanationSl:
							"Druga razlaga natančno pove, kako klub deluje; tretja je ravno nasprotna besedilu.",
					},
					{
						id: "culture-m2",
						prompt: "Katero informacijo mora soseda nujno izvedeti?",
						options: [
							"Da so dobrodošle knjige v katerem koli jeziku, tudi v slovenščini.",
							"Da se dobijo v zgornji sobi kavarne.",
							"Da ni vprašanj za razpravo.",
						],
						answer: 0,
						explanationSl:
							"Soseda ne zna angleško, zato mora vedeti, da lahko bere v slovenščini.",
					},
					{
						id: "culture-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da je treba kupiti vsaj eno pijačo.",
							"Da se po bralni uri lahko pogovarjate.",
							"Da je klub drugačen od bralnih krožkov, ki so kot domača naloga.",
						],
						answer: 2,
						explanationSl:
							"Uvodno retorično vprašanje je oglaševalski uvod, ne informacija.",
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
				id: "culture-writing",
				genre: "review",
				promptSl:
					"Spletna stran za mlade bralce išče recenzije. Napiši recenzijo knjige (ali filma po knjižni predlogi), ki te je presenetila: na kratko predstavi vsebino, oceni zgodbo in like ter povej, komu jo priporočaš.",
				minWords: 220,
				maxWords: 260,
				usePhraseIds: [
					"gripping-plot",
					"lose-yourself-in",
					"critically-acclaimed",
					"come-across",
					"judge-a-book",
				],
			},
		},
	],
};
