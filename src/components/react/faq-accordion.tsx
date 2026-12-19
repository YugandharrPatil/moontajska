import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = {
	question: string;
	answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
	{
		question: "Pour quel type de marque ?",
		answer:
			"Nous avons tourné pour l'écologie, l'hygiène, la beauté et le maquillage, le bien-être (yoga, sommeil, hypnose), la tech, le SaaS et les applis, les langues et l'éducation, l'immobilier et la comptabilité. Le point commun n'est pas le secteur : ce sont des marques qui font déjà de la pub sur Meta, TikTok ou YouTube, et dont les pubs ressemblent à celles de leurs concurrents. Une pub hero leur donne un visage qu'on reconnaît.",
	},
	{
		question: "Quelle différence avec les vidéos UGC ou TikTok à petit prix ?",
		answer:
			"Elles font du volume et se ressemblent toutes. Une pub hero fait parler de votre marque et donne envie de la partager. Les deux se complètent : la pub hero crée la notoriété, les petites vidéos convertissent derrière.",
	},
	{
		question: "Et avec une agence de pub classique ?",
		answer:
			"Un tournage pub avec réalisateur et comédiens coûte souvent 30 000 à 80 000 €. Et ces pubs gardent la chute pour la fin. Les nôtres sont pensées pour les réseaux : le hook arrive dans les 3 premières secondes.",
	},
	{
		question: "Combien de temps ça prend ?",
		answer:
			"4 semaines pour un hero, de la signature à la livraison. 2 semaines pour universe.",
	},
	{
		question: "Est-ce que j'ai mon mot à dire sur le scénario ?",
		answer:
			"Oui. Les retours sur le scénario et le montage sont illimités, jusqu'à ce que vous soyez content, dans le concept que vous avez validé. Plus vous nous laissez de liberté, plus la pub est forte.",
	},
	{
		question: "Vous garantissez les ventes ?",
		answer:
			"Non, et personne d'honnête ne le peut. On garantit une pub excellente, au niveau télé, et de la visibilité si vous la diffusez. Pour mesurer les ventes, on prévoit avec vous un code promo propre à la pub.",
	},
	{
		question: "La diffusion est-elle comprise ?",
		answer:
			"Non. Le budget de diffusion sur Meta, TikTok ou YouTube est à votre charge. Une pub hero est faite pour être poussée.",
	},
	{
		question: "Je peux tourner avec ma propre équipe ?",
		answer:
			"Oui, c'est l'offre universe : vous repartez avec 3 scénarios complets et tous les briefs pour tourner vous-même.",
	},
	{
		question: "Et si je veux plusieurs pubs ?",
		answer:
			"Chaque nouvelle pub ajoutée à un hero coûte 1 500 € HT. Pour une pub par trimestre et une stratégie sur l'année, c'est l'offre 4 saisons.",
	},
];

export default function FaqAccordion() {
	return (
		<div className="font-jost mx-auto w-full max-w-[860px]">
			<Accordion>
				{FAQ_ITEMS.map((item, index) => (
					<AccordionItem key={item.question} value={`faq-${index}`}>
						<AccordionTrigger>{item.question}</AccordionTrigger>
						<AccordionContent>
							<p>{item.answer}</p>
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</div>
	);
}
