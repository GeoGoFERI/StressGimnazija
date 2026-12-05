import type { FeedbackRequest } from "../../../src/models/ai.ts";

// Vzorčna besedila za preverjanje (izmišljena, niso besedila resničnih dijakov)
export const SAMPLE_REQUESTS: FeedbackRequest[] = [
	{
		taskId: "free-time-writing",
		genre: "informalEmail",
		promptSl:
			"Prijateljica iz Anglije te je v e-sporočilu vprašala, kaj počneš v prostem času. Odgovori ji: opiši svoj hobi, povej, kako si začel(a) in zakaj ti je všeč, ter jo povabi, da ga poskusi s tabo, ko pride na obisk.",
		minWords: 120,
		maxWords: 150,
		text: `Hi Emma,

Thanks for your email! You asked what i do in my spare time, so here is the answer. Last year I took up climbing with my cousin. At first it was very hard and my arms was always tired, but now I make progress every week.

I really like climbing because it helps me to let off steam after school. When I am on the wall I dont think about tests or homework. Also, I met a lot of new friends in the club and we often hang out after training.

When you come to Slovenia in July, you should try it with me! The climbing centre is close to my house and they have shoes for beginners. I'm sure you will love it.

Write back soon and tell me about your hobbies!

Love,
Nina`,
	},
	{
		taskId: "society-writing",
		genre: "formalEmail",
		promptSl:
			"V lokalnem časopisu si prebral(a), da zavetišče za živali poleti išče prostovoljce. Napiši formalno e-sporočilo: predstavi se, pojasni, zakaj bi rad(a) pomagal(a), povej, kdaj imaš čas, in vprašaj po obveznostih.",
		minWords: 150,
		maxWords: 180,
		text: `Dear Sir or Madam,

I am writing to apply for the volunteer position at your animal shelter, which I saw in the local newspaper last week. My name is Jan Kovač and I am a seventeen years old student at a grammar school in Celje.

I would like to help because I love animals and I want to gain experience before I study veterinary medicine. Last summer I did voluntary work at a farm, so I know how to feed animals and clean there cages. I think I could make a difference to the dogs which are waiting for a new home.

I am available from 1 July to 15 August, every day except Sundays. Could you please tell me what my duties would be and whether I need any special training? I would also like to know if volunteers must have a vaccination certificate.

I look forward to hearing from you.

Yours faithfully,
Jan Kovač`,
	},
	{
		taskId: "nature-writing",
		genre: "opinionEssay",
		promptSl:
			"Mestni svet razmišlja, da bi središče tvojega kraja zaprl za avtomobile. Napiši esej o mnenju: navedi prednosti in slabosti, upoštevaj različne skupine prebivalcev in jasno zapiši svoje stališče.",
		minWords: 180,
		maxWords: 220,
		text: `Should our town centre be car-free?

Many people believes that cars are necessary in the centre of a town. However, in my opinion closing the centre to cars would bring more advantages than disadvantages.

Firstly, fewer cars would cut down on air pollution and noise. Our main street is very narrow and in the morning the air is really bad, especially for children who walk to school. Secondly, the street could become a pedestrian zone with benches and trees, which would make the centre more attractive for tourists and for local people.

On the other hand, some shop owners are afraid that they will loose customers. Elderly people and people with disabilities may also find it difficult to reach the shops. This is why the town would have to improve public transport and allow special permits.

To sum up, I think a car-free centre is a good idea, if the town plans it carefully and listen to everyone. It is only a drop in the ocean in the fight against climate change, but it is a step in the right direction.`,
	},
	{
		taskId: "culture-writing",
		genre: "review",
		promptSl:
			"Spletna stran za mlade bralce išče recenzije. Napiši recenzijo knjige (ali filma po knjižni predlogi), ki te je presenetila: na kratko predstavi vsebino, oceni zgodbo in like ter povej, komu jo priporočaš.",
		minWords: 220,
		maxWords: 260,
		text: `A quiet book with a loud heart

I came across this novel by accident, when my sister left it on the kitchen table, and I almost didn't read it because the cover looks so boring. That would have been a mistake, because you really shouldn't judge a book by its cover.

The story follows a seventeen-year-old girl who spends one summer working in her grandfather's old bookshop in a small coastal town. Nothing dramatic happens at first: she sorts books, argues with customers and tries to avoid her grandfather, who barely speaks. Slowly, however, she discovers letters hidden inside the books, and they reveal a family secret that changes how she sees him.

What I liked most is the way the writer builds the characters. The grandfather seems cold at the beginning, but by the end he is the character I cared about the most. The dialogues are short and realistic, and some chapters are only two pages long, which makes it easy to lose yourself in the book for hours.

The only weakness is the ending, which feels a little rushed compared to the slow, careful first half. I wanted more time with the characters after the secret is revealed.

Overall, it is not a book with a gripping plot full of action, but it is honest and moving. I would recommend it to readers who enjoy family stories and to anyone who has ever found it difficult to talk to an older relative.`,
	},
];
