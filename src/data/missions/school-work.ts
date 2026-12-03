import type { Mission } from "../../models/mission";
import { openmoji } from "../images";

export const schoolWorkMission: Mission = {
	id: "school-work",
	order: 9,
	band: "B2",
	themeSl: "Šola, študij, delo in načrti za prihodnost",
	title: "Gap year or straight to uni?",
	icon: openmoji("1F393"),
	phrases: [
		{
			id: "take-a-gap-year",
			en: "take a gap year",
			kind: "collocation",
			definition:
				"to spend a year working or travelling between school and university",
			sl: "vzeti si leto premora (pred študijem)",
			example:
				"My cousin took a gap year and worked on a farm in New Zealand.",
			form: "took a gap year",
		},
		{
			id: "apply-for",
			en: "apply for (sth)",
			kind: "phrasal-verb",
			definition: "to formally ask for a job, a place or a scholarship",
			sl: "prijaviti se za, zaprositi za",
			example: "She applied for a scholarship to study in Vienna.",
			form: "applied for",
		},
		{
			id: "figure-out",
			en: "figure out",
			kind: "phrasal-verb",
			definition:
				"to understand or decide something after thinking about it",
			sl: "ugotoviti, razvozlati",
			example: "I'm still trying to figure out what I want to study.",
		},
		{
			id: "meet-a-deadline",
			en: "meet a deadline",
			kind: "collocation",
			definition: "to finish something by the time it is due",
			sl: "ujeti rok, pravočasno oddati",
			example:
				"If you don't meet the deadline, your application won't be considered.",
			form: "meet the deadline",
		},
		{
			id: "career-path",
			en: "career path",
			kind: "collocation",
			definition: "the series of jobs that lead to your long-term goal",
			sl: "poklicna pot",
			example: "There is no single correct career path.",
		},
		{
			id: "work-experience",
			en: "work experience",
			kind: "collocation",
			definition: "time spent working, often to learn what a job is like",
			sl: "delovne izkušnje",
			example:
				"Two weeks of work experience at a hospital helped me decide.",
		},
		{
			id: "entry-requirements",
			en: "entry requirements",
			kind: "collocation",
			definition:
				"the conditions you must meet to be accepted on a course",
			sl: "vpisni pogoji",
			example: "Check the entry requirements before you apply.",
		},
		{
			id: "keep-your-options-open",
			en: "keep your options open",
			kind: "idiom",
			definition: "to avoid making a final decision too early",
			sl: "pustiti si odprte možnosti",
			example:
				"I'm taking five subjects at the matura to keep my options open.",
			form: "keep my options open",
		},
		{
			id: "qualify",
			en: "qualify",
			kind: "word-family",
			definition:
				"to pass the exams or training needed for a job or course",
			sl: "usposobiti se, pridobiti kvalifikacijo",
			example: "She qualified as a nurse after three years of study.",
			form: "qualified",
			family: [
				{ word: "qualify", pos: "glagol" },
				{ word: "qualification", pos: "samostalnik" },
				{ word: "qualified", pos: "pridevnik" },
				{ word: "unqualified", pos: "nasprotje" },
			],
		},
		{
			id: "enquire",
			en: "find out → enquire",
			kind: "register-pair",
			definition: "formal way to ask for information",
			sl: "pozanimati se (formalno)",
			example: "I am writing to enquire about the entry requirements.",
			form: "enquire",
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
				id: "school-work-reading",
				title: "Gap year or straight to uni?",
				text: [
					"For decades, the path after the matura seemed simple: finish school in June, start university in October. Today, more and more students are asking whether they should **take a gap year** first. In countries such as the United Kingdom and Australia, a year between school and higher education has long been common. In Slovenia it is still unusual, but interest is growing.",
					"Supporters argue that a year away from the classroom can help young people **figure out** what they really want. Instead of choosing a degree because their friends or parents expect it, they can gain **work experience**, volunteer or travel, and return with a clearer idea of their **career path**. Some universities even say that students who take a well-planned gap year are more motivated when they finally start.",
					'However, the key words are "well-planned". A gap year spent mostly sleeping late and scrolling through social media is unlikely to impress anyone. Critics also warn that some students lose the habit of studying and find it hard to go back. There are practical issues, too. Students need to know the **entry requirements** for the course they want and whether they will have to **apply for** a place again the following year. Missing an application deadline can turn one gap year into two.',
					"Money is another concern. Travelling or living abroad is expensive, and not every family can afford it. That is why many students choose a mixed approach: they work near home for several months, save money and then travel for a shorter period.",
					"In the end, there is no answer that suits everyone. A gap year is not a holiday, and going straight to university is not a mistake. What matters is making a conscious choice rather than simply following the crowd.",
				].join("\n\n"),
				questions: [
					{
						id: "school-work-r1",
						prompt: "Gap years are a new idea in the United Kingdom.",
						options: ["True", "False", "Not given"],
						answer: 1,
						explanationSl:
							"»…has long been common« – tam niso nekaj novega.",
					},
					{
						id: "school-work-r2",
						prompt: "Supporters say a gap year can help students choose a degree for their own reasons.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»Instead of choosing a degree because their friends or parents expect it…«",
					},
					{
						id: "school-work-r3",
						prompt: "Most Slovenian universities do not accept students who have taken a gap year.",
						options: ["True", "False", "Not given"],
						answer: 2,
						explanationSl:
							"Besedilo pove le, da je leto premora v Sloveniji redko. O pravilih univerz ne govori.",
					},
					{
						id: "school-work-r4",
						prompt: "Missing a deadline could make a student's break longer than planned.",
						options: ["True", "False", "Not given"],
						answer: 0,
						explanationSl:
							"»Missing an application deadline can turn one gap year into two.«",
					},
					{
						id: "school-work-r5",
						prompt: "What is the writer's main message?",
						options: [
							"Everyone should take a gap year.",
							"Gap years are only for rich students.",
							"Both options can be good if the choice is deliberate.",
							"Universities prefer students who start immediately.",
						],
						answer: 2,
						explanationSl:
							"»What matters is making a conscious choice rather than simply following the crowd.«",
					},
					{
						id: "school-work-r6",
						prompt: 'Why do many students choose a "mixed approach"?',
						options: [
							"Because it costs less than travelling for a whole year",
							"Because universities require it",
							"Because they don't like travelling",
							"Because jobs abroad are better paid",
						],
						answer: 0,
						explanationSl:
							"Odstavek se začne z »Money is another concern«: delo doma in krajše potovanje sta cenejša.",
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
				id: "school-work-listening",
				recordingId: "gap-year",
				questions: [
					{
						id: "school-work-l1",
						prompt: "What is the conversation mainly about?",
						options: [
							"How to study law",
							"Chloe's experience of a gap year",
							"Marine research in Australia",
							"Mr Hughes's career",
						],
						answer: 1,
						explanationSl:
							"Chloe pripoveduje, kaj je počela med letom premora in kaj se je naučila.",
					},
					{
						id: "school-work-l2",
						prompt: "What is Chloe's final advice?",
						options: [
							"Everyone should take a gap year.",
							"Don't take a gap year at all.",
							"Take a gap year only if you have a plan.",
						],
						answer: 2,
						explanationSl: "»Yes, but only with a plan.«",
					},
					{
						id: "school-work-l3",
						prompt: "How long did Chloe volunteer at the research centre?",
						options: ["Three months", "Six months", "A whole year"],
						answer: 0,
						explanationSl:
							"Šest mesecev je delala v kavarni, tri mesece je bila prostovoljka.",
					},
					{
						id: "school-work-l4",
						prompt: "Which subject has Chloe applied for now?",
						options: [
							"Law",
							"Environmental science",
							"Marine biology",
							"Data science",
						],
						answer: 1,
						explanationSl:
							"»I've applied for environmental science instead of law.«",
					},
					{
						id: "school-work-l5",
						prompt: "How does Chloe feel about going back to studying?",
						options: [
							"It is easier than before.",
							"It is harder than she expected.",
							"She does not plan to study.",
						],
						answer: 1,
						explanationSl:
							"»Getting back into studying is harder than I thought.«",
					},
					{
						id: "school-work-l6",
						prompt: "What does Mr Hughes recommend during a gap year?",
						options: [
							"Working in a café",
							"Travelling as much as possible",
							"Keeping a small daily study habit",
						],
						answer: 2,
						explanationSl:
							"»Keep one small study habit … even just reading in English for twenty minutes a day.«",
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
				id: "school-work-phrases",
				phraseIds: [
					"take-a-gap-year",
					"apply-for",
					"figure-out",
					"meet-a-deadline",
					"career-path",
					"work-experience",
					"entry-requirements",
					"keep-your-options-open",
					"qualify",
					"enquire",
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
				id: "school-work-register",
				items: [
					{
						id: "school-work-g1",
						informal: "hi, is there still time to apply?",
						recipientSl: "pisarna za vpis na univerzi",
						options: [
							"Hi, still time to apply? Thx",
							"Dear Sir or Madam, I am writing to enquire whether it is still possible to apply for the undergraduate programme in biology.",
							"Dear Sir or Madam, I want to apply. Answer quickly.",
						],
						answer: 1,
						feedbackSl:
							"»I am writing to enquire whether …« je klasičen formalni začetek poizvedbe.",
					},
					{
						id: "school-work-g2",
						informal: "can u tell me more about the job?",
						recipientSl: "delodajalka (počitniško delo)",
						options: [
							"Dear Ms Lee, I would be grateful if you could give me more information about the summer position, in particular the working hours.",
							"Hey, tell me more about the job pls",
							"Dear Ms Lee, give me the details.",
						],
						answer: 0,
						feedbackSl:
							"»I would be grateful if you could …« je vljudna prošnja; »in particular« natančno pove, kaj te zanima.",
					},
					{
						id: "school-work-g3",
						informal: "i forgot to attach my CV, here it is",
						recipientSl: "kadrovska služba",
						options: [
							"oops forgot my CV lol, here",
							"Dear Mr Patel, my CV is attached now, as you can see.",
							"Dear Mr Patel, please find attached my CV, which I unfortunately forgot to include in my previous email. I apologise for any inconvenience.",
						],
						answer: 2,
						feedbackSl:
							"»Please find attached« in kratko opravičilo sta običajna v formalni korespondenci.",
					},
					{
						id: "school-work-g4",
						informal: "thx for the interview!!",
						recipientSl: "komisija za štipendije",
						options: [
							"Dear members of the committee, thank you for the opportunity to attend the interview yesterday. I enjoyed learning more about the scholarship.",
							"thx for the interview!! it was fun",
							"Dear committee, the interview has been attended.",
						],
						answer: 0,
						feedbackSl:
							"Zahvala za priložnost je vljudna in osebna. Tretja različica je nenaravna trpna oblika.",
					},
					{
						id: "school-work-g5",
						informal: "can we do the interview another day?",
						recipientSl: "profesorica, ki vodi sprejemne razgovore",
						options: [
							"Hi prof, can we move it?",
							"Dear Professor Kovač, would it be possible to reschedule my interview? Unfortunately, I have my final exam on the same day.",
							"Dear Professor Kovač, I cannot come, so the interview must be moved.",
						],
						answer: 1,
						feedbackSl:
							"Prošnja z razlogom pusti odločitev profesorici. Tretja različica ji odločitev vsiljuje.",
					},
					{
						id: "school-work-g6",
						informal: "i didn't get the email with my results",
						recipientSl: "študentski referat",
						options: [
							"where r my results??",
							"Dear Sir or Madam, you forgot to send my results.",
							"Dear Sir or Madam, I have not yet received the email with my results. Could you please check whether it was sent to the correct address?",
						],
						answer: 2,
						feedbackSl:
							"Ne obtožuješ (»you forgot«), ampak opišeš težavo in prosiš za preverjanje.",
					},
					{
						id: "school-work-g7",
						informal: "sounds cool, count me in!",
						recipientSl: "prijatelj, ki te vabi na potovanje",
						options: [
							"Sounds great – count me in! When are you planning to leave?",
							"Dear Matej, I would be delighted to accept your kind invitation.",
							"Dear Sir, I hereby confirm my participation.",
						],
						answer: 0,
						feedbackSl:
							"Prijatelju odgovoriš sproščeno; formalni različici bi zveneli kot šala.",
					},
					{
						id: "school-work-g8",
						informal: "need a reference, can u write one?",
						recipientSl: "razrednik",
						options: [
							"need a ref, can u write one?",
							"Dear Mr Zupan, I am applying for a summer programme abroad and was wondering if you would be willing to write a reference for me.",
							"Dear Mr Zupan, write me a reference by Friday.",
						],
						answer: 1,
						feedbackSl:
							"»I was wondering if you would be willing to …« je zelo vljudna prošnja za uslugo.",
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
				id: "school-work-mediation",
				reader: "mlajša sestra, ki razmišlja o študiju",
				source: "OPEN DAY – FACULTY OF NATURAL SCIENCES\n\nThinking about studying science? Join us on our Open Day on the second Saturday in February, from 9 a.m. to 1 p.m. Visit our laboratories, attend short sample lectures and talk to current students about life on campus. At 11 a.m., the admissions office will explain the entry requirements and the application timetable. Places on lab tours are limited, so please book a time slot on our website in advance. Parents are welcome. Free coffee will be served in the main hall. The faculty can be reached by tram number 3 from the city centre; parking on campus is very limited.",
				questions: [
					{
						id: "school-work-m1",
						prompt: "Katera razlaga je za sestro najboljša?",
						options: [
							"Open Day je februarja, booking na website.",
							"Fakulteta za naravoslovje ima februarja informativni dan: ogled laboratorijev, kratka predavanja in pogovor s študenti. Ob 11. uri razložijo vpisne pogoje. Za ogled laboratorijev se moraš vnaprej prijaviti na spletni strani.",
							"Na fakulteti bodo februarja začeli s predavanji za vse srednješolce.",
						],
						answer: 1,
						explanationSl:
							"Druga razlaga je popolna in v slovenščini; tretja napačno razume »sample lectures«.",
					},
					{
						id: "school-work-m2",
						prompt: "Katero informacijo mora sestra nujno izvedeti?",
						options: [
							"Da bo v glavni dvorani brezplačna kava.",
							"Da so starši dobrodošli.",
							"Da mora za ogled laboratorijev vnaprej rezervirati termin.",
						],
						answer: 2,
						explanationSl:
							"Brez rezervacije morda ne bo mogla v laboratorij.",
					},
					{
						id: "school-work-m3",
						prompt: "Kaj lahko izpustiš?",
						options: [
							"Da bo v glavni dvorani brezplačna kava.",
							"Da do fakultete pelje tramvaj številka 3.",
							"Da vpisna služba ob 11. uri razloži vpisne pogoje.",
						],
						answer: 0,
						explanationSl:
							"Kava je prijetna, a nepomembna podrobnost.",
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
				id: "school-work-writing",
				genre: "formalEmail",
				promptSl:
					"Razmišljaš o letu premora in si na spletu našel/našla program prostovoljnega dela v tujini. Napiši formalno e-sporočilo organizaciji: predstavi se, pojasni, zakaj te program zanima, in vprašaj po pogojih, stroških in rokih za prijavo.",
				minWords: 150,
				maxWords: 180,
				usePhraseIds: [
					"take-a-gap-year",
					"apply-for",
					"work-experience",
					"entry-requirements",
					"enquire",
				],
			},
		},
	],
};
