export type Case = {
	id: string;
	title: string;
	image: string;
	linkedinUrl: string;
	client: string;
	excerpt: string;
};

export const cases: Case[] = [
	{
		id: "1",
		title:
			"From Scroll-Stop to Checkout: Sisters Republic's Viral Fairy Tale Campaign",
		image: "/cases/linkedin-thumb-1.jpg",
		linkedinUrl: "https://lnkd.in/p/eeiYABAB",
		client: "Sisters Republic",
		excerpt:
			"Flipping taboos and fairy tale tropes to create a viral sensation that exceeded all performance expectations.",
	},
	{
		id: "2",
		title:
			"The Butt Dinner: The Viral Satirical Ad That Slashed Boku's CAC by 38%",
		image: "/cases/linkedin-thumb-2.jpg",
		linkedinUrl: "https://lnkd.in/p/ezKKBdSk",
		client: "Boku",
		excerpt:
			"Transforming sensitive bathroom hygiene topics into viral, self-aware entertainment that crushed customer acquisition costs.",
	},
	{
		id: "3",
		title:
			"Ce en quoi nous croyons: The Viral Self-Hypnosis Campaign for Deep Belief",
		image: "/cases/linkedin-thumb-3.jpg",
		linkedinUrl: "https://lnkd.in/p/e2cbPJVM",
		client: "Deep Belief",
		excerpt:
			"How cinematic storytelling and subconscious reprogramming concepts unlocked viral engagement for self-hypnosis.",
	},
	{
		id: "4",
		title: "Monty Python Meets Bathroom Taboos: Boku's Absurdist Comedy Spot",
		image: "/cases/linkedin-thumb-4.jpg",
		linkedinUrl: "https://lnkd.in/p/eUSkcs4S",
		client: "Boku",
		excerpt:
			"Channeling Monty Python-style absurdist humor to turn everyday toilet habits into an unforgettable brand film.",
	},
];
