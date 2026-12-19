"use client";

import { CarouselShell } from "@/components/react/carousel-shell";
import { CarouselItem } from "@/components/ui/carousel";
import type { Case } from "@/data/cases";

type CasesCarouselProps = {
	cases: Case[];
};

export default function CasesCarousel({ cases }: CasesCarouselProps) {
	return (
		<CarouselShell slideKeyPrefix="case-slide">
			{cases.map((caseItem) => (
				<CarouselItem
					key={caseItem.id}
					className="flex shrink-0 basis-full pl-2 md:basis-1/3 md:pl-3"
				>
					<a
						href={caseItem.linkedinUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="group border-border relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border bg-white text-left shadow-xs transition-all duration-300 hover:border-black/30 hover:shadow-md"
					>
						<div className="bg-muted relative aspect-[2/1] w-full overflow-hidden">
							<img
								src={caseItem.image}
								alt={caseItem.title}
								className="h-full w-full object-cover transition-transform duration-500"
								loading="lazy"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
							<div className="absolute top-3 left-3 flex items-center gap-2">
								<span className="rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
									{caseItem.client}
								</span>
							</div>
						</div>

						<div className="font-jost flex flex-1 flex-col justify-between space-y-4 p-5">
							<div className="space-y-2 text-center">
								<h3 className="text-foreground text-base font-medium">
									{caseItem.title}
								</h3>
								<p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed font-medium sm:text-sm">
									{caseItem.excerpt}
								</p>
							</div>
						</div>
					</a>
				</CarouselItem>
			))}
		</CarouselShell>
	);
}
