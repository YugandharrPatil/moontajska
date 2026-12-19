"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { CarouselShell, useIsMobile } from "@/components/react/carousel-shell";
import { CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type PricingPlan = {
	id: string;
	name: string;
	was?: string;
	price: string;
	priceSup?: string;
	isAsk?: boolean;
	timeline: string;
	features: { id: string; content: ReactNode }[];
	option?: string;
	featured?: boolean;
	ribbon?: string;
	ctaHref: string;
	ctaLabel: string;
};

const PLANS: PricingPlan[] = [
	{
		id: "universe",
		name: "universe",
		price: "2 500 €",
		priceSup: "HT",
		timeline: "en 2 semaines",
		features: [
			{
				id: "script",
				content: (
					<>
						1 scénario original :<br />
						retours illimités
					</>
				),
			},
			{ id: "hooks", content: "3 hooks" },
			{
				id: "briefs",
				content: (
					<>
						briefs casting, production,
						<br />
						réalisation et montage
					</>
				),
			},
			{
				id: "shoot",
				content: "vous tournez avec votre équipe (et vos acteurs)",
			},
			{ id: "edit", content: "montage : retours illimités" },
		],
		ctaHref: "#book-us",
		ctaLabel: "parlons-en",
	},
	{
		id: "hero",
		name: "hero",
		was: "à partir de",
		price: "5 000 €",
		priceSup: "HT",
		timeline: "en 4 semaines",
		featured: true,
		ribbon: "prix de lancement*",
		features: [
			{ id: "universe", content: "universe inclus" },
			{ id: "preprod", content: "pré-production" },
			{ id: "shoot", content: "1 jour de tournage" },
			{ id: "cast", content: "2 comédiens, 1 décor" },
			{ id: "crew", content: "1 chef op, 1 réalisateur" },
			{ id: "edit", content: "montage : retours illimités" },
			{
				id: "deliverables",
				content: (
					<>
						1 pub master (2-3 minutes)
						<br />+ 3 capsules × 3 hooks
						<br />× 2 formats (16:9, 9:16)
					</>
				),
			},
		],
		option: "qualité télé 8 000 € HT",
		ctaHref: "#book-us",
		ctaLabel: "parlons-en",
	},
	{
		id: "4-saisons",
		name: "4 saisons",
		price: "sur demande",
		isAsk: true,
		timeline: "sur 12 mois",
		features: [
			{ id: "hero-ads", content: "4 pubs hero incluses" },
			{ id: "strategy", content: "stratégie annuelle" },
			{ id: "consulting", content: "conseil mensuel" },
			{
				id: "workshops",
				content: (
					<>
						séminaires : écriture,
						<br />
						réalisation, montage,
						<br />
						IA workflow
					</>
				),
			},
			{ id: "testing", content: "tests de concepts en interne" },
		],
		ctaHref: "#book-us",
		ctaLabel: "parlons-en",
	},
];

function PlanCard({ plan }: { plan: PricingPlan }) {
	return (
		<div
			className={cn(
				"flex w-full min-w-0 flex-col rounded-[22px] p-[30px]",
				plan.featured
					? "bg-primary text-primary-foreground relative overflow-hidden"
					: "bg-muted text-foreground",
			)}
		>
			{plan.ribbon && (
				<span className="font-jost bg-primary-foreground text-primary absolute top-8 -right-[58px] w-[220px] rotate-45 py-[7px] text-center text-xs leading-none font-medium tracking-[0.02em] whitespace-nowrap">
					{plan.ribbon}
				</span>
			)}

			<h3 className="font-jost mt-1.5 text-[28px] leading-none font-semibold tracking-[-0.01em]">
				{plan.name}
			</h3>

			<p className="mt-[22px] h-5 text-[15px] leading-[20px] opacity-60">
				{plan.was ?? ""}
			</p>

			<div
				className={cn(
					"mt-2.5 flex h-[58px] items-end [font-family:'Crimson_Pro',serif] leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap",
					plan.isAsk
						? "text-[clamp(40px,4vw,50px)]"
						: "text-[clamp(46px,4.6vw,58px)]",
				)}
			>
				{plan.price}
				{plan.priceSup && (
					<sup className="font-jost mt-1 ml-[3px] self-start text-[13px] leading-none font-medium tracking-normal">
						{plan.priceSup}
					</sup>
				)}
			</div>

			<p
				className={cn(
					"mt-3 text-[15px]",
					plan.featured
						? "text-primary-foreground/70"
						: "text-muted-foreground",
				)}
			>
				{plan.timeline}
			</p>

			<ul className="mt-[22px] flex-1 space-y-[9px]">
				{plan.features.map((feature) => (
					<li
						key={`${plan.id}-${feature.id}`}
						className="flex items-start gap-2.5 text-[15px] leading-[1.45]"
					>
						<Check
							className="mt-[5px] size-3 shrink-0"
							strokeWidth={2.5}
							aria-hidden="true"
						/>
						<span>{feature.content}</span>
					</li>
				))}
			</ul>

			{plan.option && (
				<p
					className={cn(
						"mt-3.5 border-t pt-3 text-[15px] whitespace-nowrap",
						plan.featured
							? "border-primary-foreground/20 text-primary-foreground/70"
							: "border-foreground/20 text-muted-foreground",
					)}
				>
					{plan.option}
				</p>
			)}

			<a
				href={plan.ctaHref}
				className={cn(
					"mt-[26px] inline-block rounded-full px-7 py-3 text-center text-[17px] font-medium transition-opacity hover:opacity-85",
					plan.featured
						? "bg-primary-foreground text-primary"
						: "bg-primary text-primary-foreground",
				)}
			>
				{plan.ctaLabel}
			</a>
		</div>
	);
}

export default function PricingOffers() {
	const isMobile = useIsMobile();

	return (
		<div className="font-jost text-foreground text-[17px] leading-[1.55]">
			{/* Desktop & tablet 3-column grid (>= 768px) */}
			<div className="hidden md:grid md:grid-cols-3 md:items-stretch md:gap-5">
				{PLANS.map((plan) => (
					<PlanCard key={plan.id} plan={plan} />
				))}
			</div>

			{/* Mobile shadcn Carousel (< 768px only) */}
			{isMobile && (
				<CarouselShell
					className="md:hidden"
					slideKeyPrefix="pricing-slide"
					opts={{ align: "center", startIndex: 1 }}
				>
					{PLANS.map((plan) => (
						<CarouselItem
							key={plan.id}
							className="flex shrink-0 basis-[86%] pl-2 md:pl-3"
						>
							<PlanCard plan={plan} />
						</CarouselItem>
					))}
				</CarouselShell>
			)}

			<p className="text-muted-foreground mt-5 text-center text-sm">
				* prix de lancement valable avant le 1er janvier 2027.
			</p>
		</div>
	);
}
