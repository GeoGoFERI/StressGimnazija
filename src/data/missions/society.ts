import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const societyMission: Mission = {
	id: "society",
	order: 5,
	band: "B2",
	themeSl: "Družba in svet, v katerem živimo",
	title: "Volunteering: who benefits?",
	icon: openmoji("1F932"),
	phrases: [
		{
			id: "make-a-difference",
			en: "make a difference",
			kind: "collocation",
			definition: "to have a positive effect on a person or situation",
			sl: "nekaj spremeniti na bolje",
			example:
				"Even two hours a week can make a difference to a lonely person.",
		},
		{
			id: "do-voluntary-work",
			en: "do voluntary work",
			kind: "collocation",
			definition: "to work without pay in order to help others",
			sl: "opravljati prostovoljno delo",
			example: "She does voluntary work at an animal shelter.",
			form: "voluntary work",
		},
		{
			id: "raise-money",
			en: "raise money (for sth)",
			kind: "collocation",
			definition: "to collect money for a charity or a cause",
			sl: "zbirati denar (za kaj)",
			example: "Our class raised money for the local food bank.",
			form: "raised money",
		},
		{
			id: "gain-experience",
			en: "gain experience",
			kind: "collocation",
			definition: "to get knowledge or skills by doing something",
			sl: "pridobiti izkušnje",
			example:
				"Volunteering is a good way to gain experience before your first job.",
		},
		{
			id: "sign-up",
			en: "sign up (for sth)",
			kind: "phrasal-verb",
			definition:
				"to agree to take part in something by giving your name",
			sl: "prijaviti se (za kaj)",
			example: "Over thirty students signed up for the clean-up day.",
			form: "signed up",
		},
		{
			id: "help-out",
			en: "help out",
			kind: "phrasal-verb",
			definition: "to help someone, especially for a short time",
			sl: "priskočiti na pomoč, pomagati",
			example: "I help out at my aunt's café during the holidays.",
		},
		{
			id: "lend-a-hand",
			en: "lend (sb) a hand",
			kind: "idiom",
			definition: "to help someone with a task",
			sl: "pomagati komu, priskočiti na pomoč",
			example: "Could you lend a hand with these boxes?",
			form: "lend a hand",
		},
		{
			id: "benefit",
			en: "benefit",
			kind: "word-family",
			definition: "to be helped by something; an advantage you get",
			sl: "imeti korist; korist",
			example:
				"Both the volunteers and the residents benefit from the project.",
			family: [
				{ word: "benefit", pos: "glagol" },
				{ word: "beneficiary", pos: "samostalnik" },
				{ word: "beneficial", pos: "pridevnik" },
				{ word: "harmful", pos: "nasprotje" },
			],
		},
		{
			id: "assist",
			en: "help → assist",
			kind: "register-pair",
			definition:
				"formal word for 'help', used in letters and official texts",
			sl: "pomagati (formalno)",
			example: "Volunteers will assist staff during the event.",
			form: "assist",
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
				id: "society-reading",
				title: "Volunteering: who benefits?",
				text: [
					"When people think of volunteers, they usually imagine generous individuals who give up their free time to help others. That picture is accurate, but it is only half of the story. Research on volunteering repeatedly suggests that the people who help often gain almost as much as the people they help.",
					'Take Nejc, an eighteen-year-old who started to do **voluntary work** at a care home last autumn. Every Tuesday he spends two hours playing cards and chatting with elderly residents. "At first I thought I was there to **make a difference** to them," he says. "Now I realise they\'ve changed me too. I\'m more patient, and I\'m no longer nervous when I have to talk to strangers."',
					"Employers and universities have noticed this. Many application forms now ask about voluntary activities, because volunteers tend to **gain experience** in teamwork, communication and problem-solving. Critics, however, point out a risk. When students **sign up** for projects mainly to improve their CVs, the work can become superficial. A weekend spent painting a school abroad may look impressive in a photo, but it does little good if local builders could have done the job better and been paid for it.",
					"So how can volunteering benefit everyone? Experts suggest asking a simple question before you start: does this project respond to a need that the community itself has identified? Long-term commitments, even small ones, are usually more useful than short, dramatic trips. Helping to **raise money** for a local food bank, tutoring a younger pupil or reading to residents at a care home may not look exciting online, but these are the activities that organisations depend on.",
					'In the end, the most honest answer to the question "Who benefits?" may be: both sides, as long as the help is what people actually need.',
				].join("\n\n"),
				questions: [
					{
						id: "society-r1",
						prompt: "According to the text, volunteers often benefit from volunteering themselves.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»…the people who help often gain almost as much as the people they help.«",
					},
					{
						id: "society-r2",
						prompt: "Nejc volunteers at the care home every weekend.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"Prostovoljec je ob torkih, ne ob koncih tedna.",
					},
					{
						id: "society-r3",
						prompt: "Nejc plans to study medicine.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"O Nejčevih študijskih načrtih besedilo ne govori.",
					},
					{
						id: "society-r4",
						prompt: "Critics say that volunteering abroad is always harmful.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"Kritiki opozarjajo le na tveganje v nekaterih primerih (»may«, »if«), ne pravijo »vedno«.",
					},
					{
						id: "society-r5",
						prompt: "What is the writer's main point?",
						options: [
							"Volunteering abroad is better than volunteering at home.",
							"Volunteering helps both sides when it meets real needs.",
							"Students should volunteer mainly to improve their CVs.",
							"Care homes need more paid staff.",
						],
						answer: 1,
						explanationSl:
							"Zadnji stavek: koristijo obe strani, če je pomoč res potrebna.",
					},
					{
						id: "society-r6",
						prompt: "Why does the writer mention local builders?",
						options: [
							"To praise their skills",
							"To suggest that students should become builders",
							"To show that some projects take paid work away from local people",
							"To explain how schools are built",
						],
						answer: 2,
						explanationSl:
							"Prostovoljci lahko opravijo delo, za katero bi bili domači delavci plačani, in to slabše.",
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
				id: "society-phrases",
				phraseIds: [
					"make-a-difference",
					"do-voluntary-work",
					"raise-money",
					"gain-experience",
					"sign-up",
					"help-out",
					"lend-a-hand",
					"benefit",
					"assist",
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
				id: "society-register",
				items: [
					{
						id: "society-g1",
						informal: "i want to volunteer, what do i do?",
						recipientSl: "koordinatorka prostovoljcev",
						options: [
							"Dear Ms Horvat, I am interested in volunteering at your centre and would like to know how to apply. Kind regards, Tina Zupan",
							"hi, wanna volunteer, how?",
							"Dear Ms Horvat, tell me how to volunteer.",
						],
						answer: 0,
						feedbackSl:
							"»I am interested in … and would like to know …« je vljudna formalna prošnja za informacije. Tretja različica je ukaz.",
					},
					{
						id: "society-g2",
						informal: "sorry i was late, the bus was late",
						recipientSl: "vodja projekta",
						options: [
							"Sorry, bus was late, my bad.",
							"Dear Mr Kranjc, please accept my apologies for arriving late this morning. Unfortunately, my bus was delayed.",
							"Dear Mr Kranjc, the bus was late, which is not my fault.",
						],
						answer: 1,
						feedbackSl:
							"»Please accept my apologies« je formalno opravičilo; razlog navedeš mirno. Tretja različica zveni obrambno.",
					},
					{
						id: "society-g3",
						informal: "can i bring a friend?",
						recipientSl: "organizator dobrodelnega teka",
						options: [
							"yo can my mate come too?",
							"Dear organisers, my friend is coming as well.",
							"Dear organisers, would it be possible for a friend of mine to join our team? She is 17 and has run in similar events. Best regards, Maja",
						],
						answer: 2,
						feedbackSl:
							"»Would it be possible …?« vpraša, ne sporoča. Podrobnost o prijateljici pomaga organizatorju pri odločitvi.",
					},
					{
						id: "society-g4",
						informal: "the event was great, thx!",
						recipientSl: "županja",
						options: [
							"Dear Mayor, thank you very much for supporting our charity concert. Your help made a real difference.",
							"Hey Mayor, great event, thx!",
							"Dear Mayor, I hereby express gratitude for the aforementioned event.",
						],
						answer: 0,
						feedbackSl:
							"Uradno, a naravno. Tretja različica je tako toga, da zveni nenaravno; »hereby« in »aforementioned« sodita v pogodbe.",
					},
					{
						id: "society-g5",
						informal: "we need more stuff for the food drive",
						recipientSl: "lokalno podjetje (prošnja za donacijo)",
						options: [
							"We need more stuff. Can u give some?",
							"Dear Sir or Madam, I am writing on behalf of our school volunteer club to ask whether your company would consider donating food for our food drive.",
							"Give us food for the food drive.",
						],
						answer: 1,
						feedbackSl:
							"»On behalf of« pove, koga zastopaš, »would consider« pa je vljudna prošnja, ki naslovniku pusti izbiro.",
					},
					{
						id: "society-g6",
						informal: "i can't do saturday anymore",
						recipientSl: "koordinatorka prostovoljcev",
						options: [
							"cant do sat anymore",
							"Dear Ms Horvat, Saturday is cancelled.",
							"Dear Ms Horvat, I'm afraid I will no longer be able to help on Saturdays. Would it be possible to switch to Sunday mornings?",
						],
						answer: 2,
						feedbackSl:
							"»I'm afraid …« omili slabo novico, predlog nadomestnega termina pa pokaže odgovornost.",
					},
					{
						id: "society-g7",
						informal: "what's the deal with the certificate?",
						recipientSl: "šolska svetovalna služba",
						options: [
							"Dear Ms Novak, could you please tell me how I can obtain a certificate for my voluntary work?",
							"Hi, what's the deal with the certificate?",
							"Dear Ms Novak, give me my certificate.",
						],
						answer: 0,
						feedbackSl:
							"»Obtain« je formalna različica »get«. »What's the deal« je pogovorno.",
					},
					{
						id: "society-g8",
						informal: "awesome job everyone!!!",
						recipientSl: "skupina prostovoljcev po akciji",
						options: [
							"Dear volunteers, I hereby formally acknowledge your participation.",
							"Hi everyone, thank you all for your amazing work on Saturday – we collected over 200 kg of food!",
							"awesome job everyone!!!",
						],
						answer: 1,
						feedbackSl:
							"Prostovoljcem, ki jih poznaš, pišemo toplo in konkretno. Prva različica je pretirano uradna, tretja nima vsebine.",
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
				id: "society-mediation",
				reader: "dedek, ki ne more več dolgo stati",
				source: "FOOD BANK NEEDS YOU THIS DECEMBER\n\nEvery December, the number of families who visit our food bank almost doubles. We are looking for volunteers aged 16 and over to help sort donations, pack food parcels and welcome visitors. Shifts last three hours and take place on weekday afternoons and Saturday mornings. No experience is necessary, as all new volunteers receive a short training session on their first day. Please wear closed shoes, as you will be working in a warehouse. Volunteers under 18 need a consent form signed by a parent. If you cannot volunteer, you can still help by donating long-life food such as pasta, rice or tinned vegetables at any supermarket collection point.",
				questions: [
					{
						id: "society-m1",
						prompt: "Katera razlaga je za dedka najboljša?",
						options: [
							"Dedi, banka hrane decembra išče prostovoljce za triurne izmene v skladišču. Če ne moreš dolgo stati, lahko pomagaš drugače: v trgovini podariš testenine, riž ali konzerve.",
							"Dedi, food bank needs volunteers, pomagaj.",
							"Dedi, banka hrane decembra deli hrano vsem, ki pridejo v trgovino.",
						],
						answer: 0,
						explanationSl:
							"Razlaga je prilagojena dedku: pove bistvo in možnost, ki mu ustreza.",
					},
					{
						id: "society-m2",
						prompt: "Katero informacijo mora dedek nujno izvedeti?",
						options: [
							"Da izmene trajajo tri ure.",
							"Da novi prostovoljci dobijo kratko usposabljanje.",
							"Da lahko pomaga tudi tako, da v trgovini podari hrano z dolgim rokom trajanja.",
						],
						answer: 2,
						explanationSl:
							"Dedek ne more dolgo stati, zato je zanj ključna druga oblika pomoči.",
					},
					{
						id: "society-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da potrebujejo hrano z dolgim rokom trajanja, npr. riž in konzerve.",
							"Da prostovoljci, mlajši od 18 let, potrebujejo soglasje staršev.",
							"Da hrano lahko odda na zbirnem mestu v trgovini.",
						],
						answer: 1,
						explanationSl:
							"Soglasje staršev za mladoletne se dedka ne tiče.",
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
				id: "society-writing",
				genre: "formalEmail",
				promptSl:
					"V lokalnem časopisu si prebral(a), da zavetišče za živali poleti išče prostovoljce. Napiši formalno e-sporočilo: predstavi se, pojasni, zakaj bi rad(a) pomagal(a), povej, kdaj imaš čas, in vprašaj po obveznostih.",
				minWords: 150,
				maxWords: 180,
				usePhraseIds: [
					"do-voluntary-work",
					"gain-experience",
					"make-a-difference",
					"help-out",
					"assist",
				],
			},
		},
	],
};
