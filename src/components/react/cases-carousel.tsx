"use client";

import { useEffect, useState } from "react";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import type { BlogPost } from "@/data/blog";

type CasesCarouselProps = {
	posts: BlogPost[];
};

export default function CasesCarousel({ posts }: CasesCarouselProps) {
	const [api, setApi] = useState<CarouselApi>();
	const [current, setCurrent] = useState(0);
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (!api) return;

		setCount(api.scrollSnapList().length);
		setCurrent(api.selectedScrollSnap());

		const onSelect = () => {
			setCurrent(api.selectedScrollSnap());
		};

		api.on("select", onSelect);
		api.on("reInit", onSelect);

		return () => {
			api.off("select", onSelect);
		};
	}, [api]);

	return (
		<div className="relative px-0 sm:px-1 md:px-0">
			<Carousel
				opts={{
					align: "start",
					loop: true,
					slidesToScroll: 1,
				}}
				setApi={setApi}
				className="w-full"
			>
				<CarouselContent className="-ml-2 items-stretch py-2 md:-ml-3">
					{posts.map((post) => (
						<CarouselItem
							key={post.id}
							className="flex shrink-0 basis-full pl-2 md:basis-1/3 md:pl-3"
						>
							<a
								href={post.linkedinUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="group border-border relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border bg-white text-left shadow-xs transition-all duration-300 hover:border-black/30 hover:shadow-md"
							>
								<div className="bg-muted relative aspect-[2/1] w-full overflow-hidden">
									<img
										src={post.image}
										alt={post.title}
										className="h-full w-full object-cover transition-transform duration-500"
										loading="lazy"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
									<div className="absolute top-3 left-3 flex items-center gap-2">
										<span className="rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
											{post.client}
										</span>
									</div>
								</div>

								<div className="font-jost flex flex-1 flex-col justify-between space-y-4 p-5">
									<div className="space-y-2 text-center">
										<h3 className="text-foreground text-base font-medium">
											{post.title}
										</h3>
										<p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed font-medium sm:text-sm">
											{post.excerpt}
										</p>
									</div>
								</div>
							</a>
						</CarouselItem>
					))}
				</CarouselContent>

				<CarouselPrevious className="bg-background/95 border-border hover:bg-muted inset-y-auto !top-1/2 -left-4 flex size-9 -translate-y-1/2 shadow-md backdrop-blur-xs md:-left-5 lg:-left-6" />
				<CarouselNext className="bg-background/95 border-border hover:bg-muted inset-y-auto !top-1/2 -right-4 flex size-9 -translate-y-1/2 shadow-md backdrop-blur-xs md:-right-5 lg:-right-6" />
			</Carousel>

			{count > 1 && (
				<div className="flex items-center justify-center gap-1.5 pt-6">
					{Array.from({ length: count }).map((_, idx) => (
						<button
							key={idx}
							type="button"
							onClick={() => api?.scrollTo(idx)}
							className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
								current === idx
									? "bg-primary w-6"
									: "bg-muted-foreground/30 hover:bg-muted-foreground/60 w-2"
							}`}
							aria-label={`Go to slide ${idx + 1}`}
						/>
					))}
				</div>
			)}
		</div>
	);
}
