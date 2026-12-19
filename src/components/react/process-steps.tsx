"use client";

import type { ReactNode } from "react";
import { CarouselShell, useIsMobile } from "@/components/react/carousel-shell";
import { CarouselItem } from "@/components/ui/carousel";

type ProcessStep = {
	id: string;
	label: string;
	acronym: ReactNode;
	fullTitle: string;
	points: { id: string; content: ReactNode }[];
};

const STEPS: ProcessStep[] = [
	{
		id: "ecriture",
		label: "écriture",
		acronym: (
			<>
				m<i className="not-italic opacity-45">.</i>c
				<i className="not-italic opacity-45">.</i>u
				<i className="not-italic opacity-45">.</i>
			</>
		),
		fullTitle: "moontajska cinematic universe",
		points: [
			{
				id: "mcu",
				content: (
					<>
						<b className="mr-1.5 [font-family:'Crimson_Pro',serif] text-[20px]">
							mcu
						</b>
						on crée un univers pertinent au brief.
					</>
				),
			},
			{
				id: "mcu2",
				content: (
					<>
						<b className="mr-1.5 [font-family:'Crimson_Pro',serif] text-[20px]">
							mcu<sup className="text-[0.6em]">2</sup>
						</b>
						on écrit des punchlines.
					</>
				),
			},
		],
	},
	{
		id: "preproduction",
		label: "préproduction",
		acronym: (
			<>
				m<i className="not-italic opacity-45">.</i>a
				<i className="not-italic opacity-45">.</i>d
				<i className="not-italic opacity-45">.</i>
			</>
		),
		fullTitle: "moontajska artistic details",
		points: [
			{
				id: "details",
				content:
					"Casting, costumes, accessoires, décor, lumière, composition, mise en scène, son. Chaque détail préparé avec soin, pas à l'usine.",
			},
		],
	},
	{
		id: "postproduction",
		label: "postproduction",
		acronym: (
			<>
				montage
				<sup className="font-jost align-super text-[0.34em] leading-none font-semibold">
					ska
				</sup>
			</>
		),
		fullTitle: "le cut moontajska",
		points: [
			{
				id: "cut",
				content:
					"Une pub qui se regarde sans le son. Chaque coupe a une raison d'être. Toujours en avance sur le spectateur.",
			},
		],
	},
];

function StepCard({ step }: { step: ProcessStep }) {
	return (
		<article className="bg-muted text-foreground flex w-full min-w-0 flex-col rounded-[22px] p-[30px]">
			<div className="text-muted-foreground text-[15px]">{step.label}</div>
			<div className="mt-2 [font-family:'Crimson_Pro',serif] text-[clamp(48px,5vw,64px)] leading-[0.95] font-extrabold tracking-[-0.01em] whitespace-nowrap">
				{step.acronym}
			</div>
			<div className="text-muted-foreground mt-2 mb-4 text-[15px]">
				{step.fullTitle}
			</div>
			<div className="space-y-2.5">
				{step.points.map((point) => (
					<p
						key={`${step.id}-${point.id}`}
						className="text-[15px] leading-normal"
					>
						{point.content}
					</p>
				))}
			</div>
		</article>
	);
}

export default function ProcessSteps() {
	const isMobile = useIsMobile();

	return (
		<div className="font-jost text-foreground text-[17px] leading-[1.55]">
			{/* Desktop & tablet 3-column grid (>= 768px) */}
			<div className="hidden md:grid md:grid-cols-3 md:items-stretch md:gap-5">
				{STEPS.map((step) => (
					<StepCard key={step.id} step={step} />
				))}
			</div>

			{/* Mobile shadcn Carousel (< 768px only) */}
			{isMobile && (
				<CarouselShell
					className="md:hidden"
					slideKeyPrefix="process-slide"
					opts={{ align: "center" }}
				>
					{STEPS.map((step) => (
						<CarouselItem
							key={step.id}
							className="flex shrink-0 basis-[86%] pl-2 md:pl-3"
						>
							<StepCard step={step} />
						</CarouselItem>
					))}
				</CarouselShell>
			)}

			<p className="text-muted-foreground mt-5 text-center text-sm">
				mcu² = mcw, moontajska comedy writing. w = u × u.
			</p>
		</div>
	);
}
