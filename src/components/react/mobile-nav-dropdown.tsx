"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type NavLink = {
	id: number;
	text: string;
	href: string;
};

type MobileNavDropdownProps = {
	links: NavLink[];
};

export default function MobileNavDropdown({ links }: MobileNavDropdownProps) {
	const navLinks = links.filter((link) => link.href !== "/#book-us");
	const ctaLink = links.find((link) => link.href === "/#book-us");

	return (
		<div className="md:hidden">
			<DropdownMenu>
				<DropdownMenuTrigger
					render={
						<Button variant="outline" size="icon" aria-label="Menu">
							<Menu className="text-foreground size-5" />
						</Button>
					}
				/>
				<DropdownMenuContent align="end" className="font-jost min-w-44 p-2">
					{navLinks.map((link) => (
						<DropdownMenuItem
							key={link.id}
							render={<a href={link.href} />}
							className="cursor-pointer justify-center py-2 text-sm"
						>
							{link.text}
						</DropdownMenuItem>
					))}
					{ctaLink && (
						<>
							<DropdownMenuSeparator className="my-1.5" />
							<DropdownMenuItem
								render={<a href={ctaLink.href} />}
								className="bg-primary text-primary-foreground focus:bg-primary/90 focus:text-primary-foreground cursor-pointer justify-center rounded-full py-2 text-sm font-medium"
							>
								{ctaLink.text}
							</DropdownMenuItem>
						</>
					)}
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
}
