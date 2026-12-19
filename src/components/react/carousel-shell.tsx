"use client";

import {
	type ComponentProps,
	type ReactNode,
	useEffect,
	useState,
} from "react";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

export function useIsMobile(maxWidth = 767) {
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const mql = window.matchMedia(`(max-width: ${maxWidth}px)`);
		const update = () => setIsMobile(mql.matches);
		update();
		mql.addEventListener("change", update);
		return () => mql.removeEventListener("change", update);
	}, [maxWidth]);

	return isMobile;
}

type CarouselShellProps = {
	children: ReactNode;
	opts?: ComponentProps<typeof Carousel>["opts"];
	slideKeyPrefix?: string;
	className?: string;
};

export function CarouselShell({
	children,
	opts,
	slideKeyPrefix = "slide",
	className,
}: CarouselShellProps) {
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
			api.off("reInit", onSelect);
		};
	}, [api]);

	return (
		<div className={cn("relative px-0 sm:px-1 md:px-0", className)}>
			<Carousel
				opts={{
					align: "start",
					loop: true,
					slidesToScroll: 1,
					...opts,
				}}
				setApi={setApi}
				className="w-full"
			>
				<CarouselContent className="-ml-2 items-stretch py-2 md:-ml-3">
					{children}
				</CarouselContent>

				<CarouselPrevious className="bg-background/95 border-border hover:bg-muted inset-y-auto !top-1/2 -left-4 flex size-9 -translate-y-1/2 shadow-md backdrop-blur-xs md:-left-5 lg:-left-6" />
				<CarouselNext className="bg-background/95 border-border hover:bg-muted inset-y-auto !top-1/2 -right-4 flex size-9 -translate-y-1/2 shadow-md backdrop-blur-xs md:-right-5 lg:-right-6" />
			</Carousel>

			{count > 1 && (
				<div className="flex items-center justify-center gap-1.5 pt-6">
					{Array.from({ length: count }, (_, i) => i).map((slideIndex) => (
						<button
							key={`${slideKeyPrefix}-${slideIndex}`}
							type="button"
							onClick={() => api?.scrollTo(slideIndex)}
							className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
								current === slideIndex
									? "bg-primary w-6"
									: "bg-muted-foreground/30 hover:bg-muted-foreground/60 w-2"
							}`}
							aria-label={`Go to slide ${slideIndex + 1}`}
						/>
					))}
				</div>
			)}
		</div>
	);
}
