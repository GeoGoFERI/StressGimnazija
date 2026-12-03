import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const thenNowMission: Mission = {
	id: "then-now",
	order: 7,
	band: "B2",
	themeSl: "Nekoč, danes, jutri",
	title: "Then and now",
	icon: openmoji("1F570"),
	phrases: [
		{
			id: "look-back-on",
			en: "look back on (sth)",
			kind: "phrasal-verb",
			definition: "to think about something that happened in the past",
			sl: "ozreti se nazaj na kaj",
			example:
				"My grandmother looks back on her school days with a smile.",
			form: "looks back on",
		},
		{
			id: "catch-on",
			en: "catch on",
			kind: "phrasal-verb",
			definition: "to become popular or fashionable",
			sl: "prijeti se, postati priljubljen",
			example: "Video calls caught on quickly during the pandemic.",
			form: "caught on",
		},
		{
			id: "way-of-life",
			en: "way of life",
			kind: "collocation",
			definition: "the typical way a person or a group lives",
			sl: "način življenja",
			example:
				"Farming was a whole way of life in my grandfather's village.",
		},
		{
			id: "standard-of-living",
			en: "standard of living",
			kind: "collocation",
			definition:
				"how comfortable people's lives are, based on money and conditions",
			sl: "življenjski standard",
			example:
				"The standard of living in Slovenia has risen a lot since the 1970s.",
		},
		{
			id: "bring-about-change",
			en: "bring about change",
			kind: "collocation",
			definition: "to make something change",
			sl: "povzročiti spremembe",
			example: "New technology can bring about change very quickly.",
		},
		{
			id: "in-the-old-days",
			en: "in the old days",
			kind: "collocation",
			definition: "in the past, usually when the speaker was young",
			sl: "v starih časih, nekoč",
			example: "In the old days, we wrote letters instead of messages.",
		},
		{
			id: "keep-up-with-the-times",
			en: "keep up with the times",
			kind: "idiom",
			definition: "to change your ideas or habits as the world changes",
			sl: "iti v korak s časom",
			example: "My dad is trying hard to keep up with the times.",
		},
		{
			id: "tradition",
			en: "tradition",
			kind: "word-family",
			definition:
				"a custom or belief passed from one generation to the next",
			sl: "tradicija, običaj",
			example: "Baking potica at Christmas is a family tradition.",
			family: [
				{ word: "tradition", pos: "samostalnik" },
				{ word: "traditional", pos: "pridevnik" },
				{ word: "traditionally", pos: "prislov" },
				{ word: "modern", pos: "nasprotje" },
			],
		},
		{
			id: "increase",
			en: "go up → increase",
			kind: "register-pair",
			definition:
				"formal word for 'go up', especially for numbers and prices",
			sl: "povečati se, naraščati (formalno)",
			example:
				"The number of people working from home continues to increase.",
			form: "increase",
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
				id: "then-now-reading",
				title: "Then and now",
				text: [
					'Ask your grandparents what their teenage years were like, and you might be surprised. When my grandmother was sixteen, in the early 1970s, her family did not have a telephone at home. If she wanted to meet a friend, she walked to their house and knocked on the door. "We didn\'t need to plan everything," she says. "**In the old days**, you just went out and found people."',
					"Her **way of life** was very different from mine. She helped on the family farm before school, wore clothes her mother had made and watched television only on Saturday evenings, when half the village gathered at the neighbours' house. Today, the **standard of living** in most of Europe is much higher. We have washing machines, cheap flights and a library of films in our pockets.",
					'But when she **looks back on** those years, my grandmother does not only feel nostalgic. She remembers how hard her parents worked and how few choices women had. "I wanted to study, but my father thought it was a waste of money for a girl," she tells me. New laws, better schools and changing attitudes helped to **bring about change**, and her daughter, my mother, went to university.',
					"What about the future? Some predictions from the past now sound funny. In the 1960s, many people expected flying cars by the year 2000. Other ideas, such as video calls, took decades to **catch on**, but are now completely normal. It is impossible to know exactly what life will be like when I am my grandmother's age, but one thing seems certain: young people will once again have to explain to their grandparents how the latest technology works.",
				].join("\n\n"),
				questions: [
					{
						id: "then-now-r1",
						prompt: "The writer's grandmother had a telephone at home when she was sixteen.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"»…her family did not have a telephone at home.«",
					},
					{
						id: "then-now-r2",
						prompt: "The grandmother watched television together with other people from the village.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"Ob sobotah se je pol vasi zbralo pri sosedih.",
					},
					{
						id: "then-now-r3",
						prompt: "The grandmother still lives on the family farm.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Kje babica živi danes, besedilo ne pove.",
					},
					{
						id: "then-now-r4",
						prompt: "The writer's mother studied at university.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…her daughter, my mother, went to university.«",
					},
					{
						id: "then-now-r5",
						prompt: "What is the text mainly about?",
						options: [
							"The history of television",
							"How life has changed across three generations",
							"Why the 1970s were better than today",
							"How to plan a meeting with friends",
						],
						answer: 1,
						explanationSl:
							"Besedilo primerja babico, mamo in pisca ter razmišlja o prihodnosti.",
					},
					{
						id: "then-now-r6",
						prompt: "What does the last sentence suggest?",
						options: [
							"Young people dislike technology.",
							"Grandparents will stop using phones.",
							"Technology will stop changing.",
							"Each generation will need help with new technology.",
						],
						answer: 3,
						explanationSl:
							"»Once again« pomeni, da se bo zgodba ponovila: mladi bodo spet razlagali novo tehnologijo starejšim.",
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
				id: "then-now-phrases",
				phraseIds: [
					"look-back-on",
					"catch-on",
					"way-of-life",
					"standard-of-living",
					"bring-about-change",
					"in-the-old-days",
					"keep-up-with-the-times",
					"tradition",
					"increase",
				],
			},
		},
		{
			id: "vaja",
			labelSl: "Vaja",
			strand: "jezik",
			minutes: 4,
			task: {
				type: "useOfEnglish",
				id: "then-now-uoe",
				items: [
					{
						id: "then-now-u1",
						kind: "wordFormation",
						sentence: "My town has changed ___ since the 1990s.",
						base: "considerable",
						accepted: ["considerably"],
					},
					{
						id: "then-now-u2",
						kind: "wordFormation",
						sentence:
							"Potica is a ___ part of Christmas in many Slovenian homes.",
						base: "tradition",
						accepted: ["traditional"],
						phraseId: "tradition",
					},
					{
						id: "then-now-u3",
						kind: "wordFormation",
						sentence:
							"___, people got married much younger than they do today.",
						base: "tradition",
						accepted: ["traditionally"],
						phraseId: "tradition",
					},
					{
						id: "then-now-u4",
						kind: "wordFormation",
						sentence:
							"There has been a huge ___ in the number of students studying abroad.",
						base: "grow",
						accepted: ["growth"],
					},
					{
						id: "then-now-u5",
						kind: "openCloze",
						sentence:
							"My grandfather often looks back ___ his childhood with pride.",
						accepted: ["on"],
						phraseId: "look-back-on",
					},
					{
						id: "then-now-u6",
						kind: "openCloze",
						sentence:
							"Online shopping caught ___ quickly in the 2000s.",
						accepted: ["on"],
						phraseId: "catch-on",
					},
					{
						id: "then-now-u7",
						kind: "mcCloze",
						sentence:
							"It isn't easy for everyone to keep up ___ the times.",
						options: ["on", "with", "to", "at"],
						answer: 1,
						phraseId: "keep-up-with-the-times",
					},
					{
						id: "then-now-u8",
						kind: "mcCloze",
						sentence:
							"The new law helped to ___ about real change.",
						options: ["take", "make", "bring", "come"],
						answer: 2,
						phraseId: "bring-about-change",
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
				id: "then-now-mediation",
				reader: "teta, ki je odraščala v sedemdesetih",
				source: "CHILDHOOD THEN AND NOW – NEW EXHIBITION\n\nWhat did children play with fifty years ago? Our new exhibition compares toys, school objects and everyday items from the 1970s with those of today. Visitors can try old games, sit at a wooden school desk and listen to recorded memories of local residents. We are also collecting stories: if you grew up in the 1960s or 1970s, bring an old photo or object, and we will record your memories for our archive. The exhibition is open Tuesday to Sunday from 10 a.m. to 6 p.m. until the end of March. Entry is free for visitors over 65 and children under 7.",
				questions: [
					{
						id: "then-now-m1",
						prompt: "Katera razlaga je za teto najboljša?",
						options: [
							"Teta, v muzeju imajo exhibition o childhood.",
							"Teta, muzej kupuje stare igrače iz sedemdesetih let.",
							"Teta, v muzeju je nova razstava o otroštvu nekoč in danes. Lahko poskusiš stare igre, zbirajo pa tudi spomine: če prineseš staro fotografijo ali predmet, posnamejo tvojo zgodbo.",
						],
						answer: 2,
						explanationSl:
							"Tretja razlaga pove, kaj je na razstavi in zakaj je zanimiva prav za teto.",
					},
					{
						id: "then-now-m2",
						prompt: "Katero informacijo mora teta nujno izvedeti?",
						options: [
							"Da otroci do 7. leta nimajo vstopnine.",
							"Da zbirajo spomine ljudi, ki so odraščali v 60. ali 70. letih, in da lahko prinese fotografijo ali predmet.",
							"Da obiskovalci lahko sedijo v stari šolski klopi.",
						],
						answer: 1,
						explanationSl:
							"Teta je odraščala v sedemdesetih, zato lahko sodeluje s svojo zgodbo.",
					},
					{
						id: "then-now-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da je razstava odprta od torka do nedelje.",
							"Da imajo otroci do 7. leta brezplačen vstop.",
							"Da je razstava na ogled do konca marca.",
						],
						answer: 1,
						explanationSl:
							"Brezplačen vstop za otroke teti ne pomaga, odpiralni čas in rok pa sta pomembna.",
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
				id: "then-now-writing",
				genre: "article",
				promptSl:
					"Revija za mlade objavlja članke na temo »Then and now«. Napiši članek, v katerem primerjaš svoje vsakdanje življenje z življenjem starih staršev pri tvojih letih in razmisliš, kaj bo drugače čez 50 let.",
				minWords: 180,
				maxWords: 220,
				usePhraseIds: [
					"look-back-on",
					"way-of-life",
					"in-the-old-days",
					"keep-up-with-the-times",
					"tradition",
				],
			},
		},
	],
};
