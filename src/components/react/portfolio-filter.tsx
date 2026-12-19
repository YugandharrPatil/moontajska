"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
	CATEGORIES,
	type Category,
	portfolioSections,
	type VideoItem,
} from "@/data/portfolio";

function getCleanVimeoId(videoId: string): string {
	const match = videoId.toString().match(/(?:video\/|vimeo\.com\/|^)(\\d+)/);
	return match
		? match[1]
		: videoId.toString().replace(/[^0-9]/g, "") || videoId;
}

function VideoCard({ video }: { video: VideoItem }) {
	const cleanId = getCleanVimeoId(video.id);

	return (
		<div
			data-aspect={video.aspect}
			className="border-border group relative h-full w-full overflow-hidden rounded-lg border bg-black shadow-xs"
		>
			<div
				className={`relative w-full overflow-hidden bg-black ${
					video.aspect === "portrait" ? "aspect-[9/16]" : "aspect-[16/9]"
				}`}
			>
				<iframe
					src={`https://player.vimeo.com/video/${cleanId}?autopause=0&loop=0&muted=0&title=1&portrait=0&byline=0`}
					className="absolute inset-0 h-full w-full border-0"
					allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
					referrerPolicy="strict-origin-when-cross-origin"
					allowFullScreen
					loading="lazy"
					title={video.title}
				/>
			</div>
		</div>
	);
}

export default function PortfolioFilter() {
	const [activeCategory, setActiveCategory] = useState<Category>("All");
	const [clickCount, setClickCount] = useState<number>(0);
	const [chunkHeight, setChunkHeight] = useState<number>(980);
	const [totalHeight, setTotalHeight] = useState<number>(0);
	const gridRef = useRef<HTMLDivElement>(null);

	// Flat list of all videos (deduplicated for category filtering)
	const allVideos = useMemo(() => {
		const list: VideoItem[] = [];
		const seen = new Set<string>();
		for (const section of portfolioSections) {
			for (const video of [...section.leftVideos, ...section.rightVideos]) {
				if (!seen.has(video.id)) {
					seen.add(video.id);
					list.push(video);
				}
			}
		}
		return list;
	}, []);

	// Compute Left and Right bento column lists
	const { leftCol, rightCol } = useMemo(() => {
		if (activeCategory === "All") {
			return {
				leftCol: portfolioSections.flatMap((s) => s.leftVideos),
				rightCol: portfolioSections.flatMap((s) => s.rightVideos),
			};
		}

		const filtered = allVideos.filter((v) => v.category === activeCategory);
		const portraits = filtered.filter((v) => v.aspect === "portrait");
		const landscapes = filtered.filter((v) => v.aspect === "landscape");

		const left: VideoItem[] = [];
		const right: VideoItem[] = [];

		// Distribute pairs of portraits so 2 portrait videos sit side by side (col-span-1 each)
		while (portraits.length >= 2) {
			if (left.length <= right.length) {
				left.push(portraits.shift()!);
				left.push(portraits.shift()!);
			} else {
				right.push(portraits.shift()!);
				right.push(portraits.shift()!);
			}
		}

		// Distribute landscapes (col-span-2)
		while (landscapes.length > 0) {
			if (left.length <= right.length) {
				left.push(landscapes.shift()!);
			} else {
				right.push(landscapes.shift()!);
			}
		}

		// Any leftover single portrait
		if (portraits.length === 1) {
			if (left.length <= right.length) {
				left.push(portraits.shift()!);
			} else {
				right.push(portraits.shift()!);
			}
		}

		return { leftCol: left, rightCol: right };
	}, [activeCategory, allVideos]);

	// Measure 1 vertical + 1 horizontal + 1/2 horizontal worth of height and total grid height
	const updateMeasurements = useCallback(() => {
		if (!gridRef.current) return;

		setTotalHeight(gridRef.current.scrollHeight);

		const portraitEl = gridRef.current.querySelector<HTMLElement>(
			'[data-aspect="portrait"]',
		);
		const landscapeEl = gridRef.current.querySelector<HTMLElement>(
			'[data-aspect="landscape"]',
		);
		const computedStyle = window.getComputedStyle(gridRef.current);
		const gap = parseFloat(computedStyle.rowGap) || 12;

		if (portraitEl && landscapeEl) {
			const hV = portraitEl.offsetHeight;
			const hH = landscapeEl.offsetHeight;
			const measured = Math.round(hV + hH + 0.5 * hH + 2 * gap);
			if (measured > 0) {
				setChunkHeight(measured);
				return;
			}
		}

		// Fallback based on column width
		const containerWidth = gridRef.current.offsetWidth;
		const isDesktop = containerWidth >= 768;
		const colWidth = isDesktop ? (containerWidth - gap) / 2 : containerWidth;
		const hH = colWidth * (9 / 16);
		const hV = ((colWidth - gap) / 2) * (16 / 9);
		const fallback = Math.round(hV + hH + 0.5 * hH + 2 * gap);
		if (fallback > 0) {
			setChunkHeight(fallback);
		}
	}, []);

	useEffect(() => {
		updateMeasurements();

		if (!gridRef.current) return;
		const resizeObserver = new ResizeObserver(() => {
			updateMeasurements();
		});
		resizeObserver.observe(gridRef.current);

		return () => {
			resizeObserver.disconnect();
		};
	}, [updateMeasurements]);

	const handleCategoryChange = (category: Category) => {
		setActiveCategory(category);
		setClickCount(0);
	};

	const handleSeeMore = () => {
		setClickCount((prev) => prev + 1);
	};

	// Determine current max height limit and whether the end has been reached
	const currentLimit = chunkHeight * (clickCount + 1);
	const hasReachedEnd = totalHeight > 0 && currentLimit >= totalHeight - 20;

	return (
		<div className="w-full space-y-3">
			{/* Category Filter Buttons */}
			<div className="flex flex-wrap items-center justify-center gap-1 md:gap-3">
				{CATEGORIES.map((category) => {
					const isActive = activeCategory === category;

					return (
						<Button
							key={category}
							variant="ghost"
							size="default"
							onClick={() => handleCategoryChange(category)}
							className={`font-jost h-7 rounded-full px-3 text-xs font-medium lowercase transition-all md:h-8 md:px-4 md:text-sm ${
								isActive
									? "bg-muted text-foreground font-semibold"
									: "text-muted-foreground hover:text-foreground"
							}`}
						>
							{category}
						</Button>
					);
				})}
			</div>

			{/* Bento Grid with See More height reveal */}
			<div className="relative">
				<div
					style={{
						maxHeight: hasReachedEnd ? "none" : `${currentLimit}px`,
					}}
					className={`transition-[max-height] duration-700 ease-in-out ${
						hasReachedEnd ? "overflow-visible" : "overflow-hidden"
					}`}
				>
					{/* One Large Bento Box Grid without any section headings */}
					<div
						ref={gridRef}
						className="grid grid-cols-1 items-start gap-2 md:grid-cols-2 md:gap-3"
					>
						{/* Left Bento Column */}
						<div className="grid grid-cols-2 gap-2 md:gap-3">
							{leftCol.map((video) => (
								<div
									key={`${video.id}-left-${video.title}`}
									className={
										video.aspect === "landscape" ? "col-span-2" : "col-span-1"
									}
								>
									<VideoCard video={video} />
								</div>
							))}
						</div>

						{/* Right Bento Column */}
						<div className="grid grid-cols-2 gap-2 md:gap-3">
							{rightCol.map((video) => (
								<div
									key={`${video.id}-right-${video.title}`}
									className={
										video.aspect === "landscape" ? "col-span-2" : "col-span-1"
									}
								>
									<VideoCard video={video} />
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Soft gradient fade overlay when clipped */}
				{!hasReachedEnd && (
					<div className="from-background via-background/70 pointer-events-none absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-t to-transparent md:h-36" />
				)}
			</div>

			{/* + de vidéos Button (keeps going until we reach the end) */}
			{!hasReachedEnd && (
				<div className="flex justify-center pt-2 pb-4">
					<button
						type="button"
						onClick={handleSeeMore}
						className="font-jost inline-block cursor-pointer rounded-full border border-black px-6 py-2 text-base transition-all hover:bg-black hover:text-white"
					>
						+ de vidéos
					</button>
				</div>
			)}
		</div>
	);
}
