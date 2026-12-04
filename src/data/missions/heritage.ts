import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const heritageMission: Mission = {
	id: "heritage",
	order: 13,
	band: "C1",
	themeSl: "Dediščina preteklosti in dosežki sedanjosti",
	title: "Inventions we take for granted",
	icon: openmoji("1F4A1"),
	phrases: [
		{
			id: "take-for-granted",
			en: "take sth for granted",
			kind: "idiom",
			definition:
				"to expect something to always be there and not appreciate it",
			sl: "jemati kaj za samoumevno",
			example: "We take clean running water for granted.",
			form: "for granted",
		},
		{
			id: "come-about",
			en: "come about",
			kind: "phrasal-verb",
			definition: "to happen, often in an unexpected way",
			sl: "nastati, zgoditi se",
			example: "Many inventions came about by accident.",
			form: "came about",
		},
		{
			id: "build-on",
			en: "build on (sth)",
			kind: "phrasal-verb",
			definition:
				"to use an earlier success as a base for further progress",
			sl: "nadgraditi kaj, graditi na čem",
			example: "Every inventor builds on the work of others.",
			form: "builds on",
		},
		{
			id: "come-into-use",
			en: "come into use",
			kind: "collocation",
			definition: "to start being used",
			sl: "priti v uporabo",
			example: "Paper money came into use in China many centuries ago.",
			form: "came into use",
		},
		{
			id: "pave-the-way",
			en: "pave the way for (sth)",
			kind: "collocation",
			definition:
				"to make it possible or easier for something to happen later",
			sl: "utreti pot čemu",
			example: "The printing press paved the way for modern newspapers.",
			form: "paved the way for",
		},
		{
			id: "widely-used",
			en: "widely used",
			kind: "collocation",
			definition: "used by many people in many places",
			sl: "splošno razširjen, pogosto uporabljan",
			example: "Today, QR codes are widely used for payments.",
		},
		{
			id: "major-breakthrough",
			en: "major breakthrough",
			kind: "collocation",
			definition: "an important new discovery or development",
			sl: "velik preboj",
			example: "The first vaccine was a major breakthrough in medicine.",
		},
		{
			id: "invent",
			en: "invent",
			kind: "word-family",
			definition:
				"to design or create something that did not exist before",
			sl: "izumiti",
			example: "Nobody knows exactly who invented the wheel.",
			form: "invented",
			family: [
				{ word: "invent", pos: "glagol" },
				{ word: "invention", pos: "samostalnik" },
				{ word: "inventive", pos: "pridevnik" },
				{ word: "unoriginal", pos: "nasprotje" },
			],
		},
		{
			id: "establish",
			en: "set up → establish",
			kind: "register-pair",
			definition:
				"formal word for 'set up' or 'start' an organisation or system",
			sl: "ustanoviti (formalno)",
			example:
				"The town's first public library was established over a century ago.",
			form: "established",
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
				id: "heritage-reading",
				title: "Inventions we take for granted",
				text: [
					"Think about the first ten minutes of your day. You probably switched off an alarm on your phone, turned on a light, used a toilet that flushed and took something out of the fridge. None of these actions requires a second thought, which is exactly why we take them **for granted**. Yet each of them depends on inventions that once seemed astonishing, and some of them **came about** in surprisingly unlikely ways.",
					"Consider the tin can. Food preserved in sealed metal containers began to **come into use** in the early nineteenth century, largely to feed soldiers and sailors on long journeys. For several decades, however, nobody produced a convenient tool to open them; people used knives, chisels or even rocks. The can opener appeared roughly half a century after the can itself, a reminder that inventions rarely arrive as complete solutions. More often, each generation **builds on** the partial ideas of the previous one.",
					"Slovenia has its own examples of this gradual process. In the early 1840s, Janez Puhar, a priest and inventor, developed a method of taking photographs on glass. In the late 1920s, the engineer Herman Potočnik Noordung published detailed designs for a wheel-shaped space station and described how a satellite could remain above a fixed point on Earth. His work received little attention during his short life, but it helped to **pave the way for** ideas that are now taken seriously by every space agency: many of today's communication and weather satellites travel in exactly the kind of orbit he described.",
					"What these stories share is that a **major breakthrough** is seldom recognised immediately. Inventions need materials, money and, above all, people who see a use for them. Early bicycles were considered dangerous and slightly ridiculous by many observers, and it took years before they became an ordinary way of getting to work.",
					"Perhaps that is the most useful lesson for us. Today's strange experiments may become tomorrow's everyday objects. The next time you charge a phone or press a light switch, it might be worth remembering that someone, somewhere, once had to imagine it.",
				].join("\n\n"),
				questions: [
					{
						id: "heritage-r1",
						prompt: "The tin can and the can opener were invented at about the same time.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"Odpirač se je pojavil približno pol stoletja za konzervo.",
					},
					{
						id: "heritage-r2",
						prompt: "People once opened tins with tools such as knives and chisels.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…people used knives, chisels or even rocks.«",
					},
					{
						id: "heritage-r3",
						prompt: "Janez Puhar became rich from his invention.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"O Puharjevem zaslužku besedilo ne pove ničesar.",
					},
					{
						id: "heritage-r4",
						prompt: "Herman Potočnik Noordung's ideas were widely praised during his lifetime.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"»His work received little attention during his short life.«",
					},
					{
						id: "heritage-r5",
						prompt: "What is the main idea of the text?",
						options: [
							"Slovenia invented most modern technology.",
							"Everyday inventions usually develop gradually and are often recognised late.",
							"The can opener was the most important invention in history.",
							"Satellites are more important than phones.",
						],
						answer: 1,
						explanationSl:
							"Vsi primeri kažejo počasen razvoj in pozno priznanje.",
					},
					{
						id: "heritage-r6",
						prompt: "Why does the writer end by mentioning phones and light switches?",
						options: [
							"To explain how electricity works",
							"To criticise people who use phones too much",
							"To encourage readers to appreciate ordinary technology",
							"To predict which inventions will disappear",
						],
						answer: 2,
						explanationSl:
							"Konec nas povabi, da cenimo stvari, ki se nam zdijo samoumevne.",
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
				id: "heritage-phrases",
				phraseIds: [
					"take-for-granted",
					"come-about",
					"build-on",
					"come-into-use",
					"pave-the-way",
					"widely-used",
					"major-breakthrough",
					"invent",
					"establish",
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
				id: "heritage-linkers",
				items: [
					{
						id: "heritage-k1",
						prompt: "The tin can was invented in the early 1800s; the can opener, ___, appeared decades later.",
						options: ["by contrast", "as a result", "likewise"],
						answer: 0,
						explanationSl:
							"»By contrast« postavi drugo dejstvo v nasprotje s prvim.",
					},
					{
						id: "heritage-k2",
						prompt: "___ his designs were ignored at first, they later influenced space research.",
						options: ["Despite", "Although", "In spite"],
						answer: 1,
						explanationSl:
							"»Although« + cel stavek; »despite« in »in spite of« zahtevata samostalnik.",
					},
					{
						id: "heritage-k3",
						prompt: "The idea was brilliant; ___, nobody had the materials to build it.",
						options: ["therefore", "however", "moreover"],
						answer: 1,
						explanationSl: "»However« uvaja nepričakovano oviro.",
					},
					{
						id: "heritage-k4",
						prompt: "Satellites in this orbit stay above one point on Earth, ___ making them ideal for television.",
						options: ["thereby", "whereas", "whereby"],
						answer: 0,
						explanationSl:
							"»Thereby« + -ing izrazi posledico prejšnje trditve.",
					},
					{
						id: "heritage-k5",
						prompt: "Puhar's method was remarkably innovative. ___, it was never widely adopted.",
						options: ["Hence", "Similarly", "Even so"],
						answer: 2,
						explanationSl:
							"»Even so« (kljub temu) uvaja nasprotje.",
					},
					{
						id: "heritage-k6",
						prompt: "Inventors need money, ___ access to materials and skilled workers.",
						options: ["let alone", "not to mention", "rather than"],
						answer: 1,
						explanationSl:
							"»Not to mention« doda še pomembnejši ali očiten primer v pritrdilni povedi.",
					},
					{
						id: "heritage-k7",
						prompt: "The system worked ___ the engineers had predicted.",
						options: ["exactly as", "as long as", "so that"],
						answer: 0,
						explanationSl:
							"»Exactly as« (natanko tako, kot) izraža skladnost.",
					},
					{
						id: "heritage-k8",
						prompt: "___ the invention of the light bulb, most homes were lit by candles or oil lamps.",
						options: ["Owing to", "In spite of", "Prior to"],
						answer: 2,
						explanationSl:
							"»Prior to« je formalna različica »before«.",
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
				id: "heritage-mediation",
				reader: "bratranec (12 let), ki dela šolski projekt o izumih",
				source: "SLOVENIAN INVENTORS – FAMILY WEEKEND\n\nThis weekend, our museum celebrates Slovenian inventors and engineers. Guided tours in English start at 11 a.m. and 3 p.m. and last about 45 minutes. Children can build a simple model satellite in the workshop room; materials are provided, but places are limited to 20 per session and must be booked at the ticket office on arrival. A short documentary about Herman Potočnik Noordung will be shown every hour in the cinema hall. Students who bring a valid school ID get 50% off the entrance fee. Please note that the café will be closed for renovation, so bring your own snacks.",
				questions: [
					{
						id: "heritage-m1",
						prompt: "Katera razlaga je za bratranca najboljša?",
						options: [
							"Ta konec tedna je v muzeju vikend slovenskih izumiteljev: vodeni ogledi ob 11. in 15. uri, delavnica, kjer narediš model satelita, in vsako uro kratek film o Hermanu Potočniku Noordungu.",
							"V muzeju je Inventors Weekend, ogledi so in English.",
							"Muzej bo ta konec tedna zaprt zaradi prenove.",
						],
						answer: 0,
						explanationSl:
							"Prva razlaga pove vse, kar je zanimivo za projekt; tretja zamenja kavarno z muzejem.",
					},
					{
						id: "heritage-m2",
						prompt: "Katero informacijo mora bratranec nujno izvedeti?",
						options: [
							"Da vodeni ogledi trajajo približno 45 minut.",
							"Da je na delavnici samo 20 mest na termin, zato se mora prijaviti takoj ob prihodu.",
							"Da bo kavarna zaprta zaradi prenove.",
						],
						answer: 1,
						explanationSl:
							"Če se ne prijavi takoj, morda ne bo mogel narediti modela satelita.",
					},
					{
						id: "heritage-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da je kavarna zaprta, zato naj prinese prigrizek.",
							"Da dijaki in učenci s šolsko izkaznico dobijo popust.",
							"Da vodeni ogledi trajajo približno 45 minut.",
						],
						answer: 2,
						explanationSl:
							"Trajanje ogleda je podrobnost; popust in hrana sta za obisk bolj uporabna.",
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
				id: "heritage-writing",
				genre: "article",
				promptSl:
					"Spletni portal za mlade pripravlja serijo člankov »Inventions we take for granted«. Napiši članek o izumu, brez katerega si ne predstavljaš dneva: opiši, kako je nastal, kako je spremenil življenje in kakšna bi lahko bila njegova prihodnost.",
				minWords: 240,
				maxWords: 280,
				usePhraseIds: [
					"take-for-granted",
					"come-about",
					"pave-the-way",
					"widely-used",
					"invent",
				],
			},
		},
	],
};
