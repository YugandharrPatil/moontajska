// @ts-check

import node from "@astrojs/node";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
	output: "server",
	adapter: process.env.LOCAL_PREVIEW ? node({ mode: "standalone" }) : vercel(),

	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},

	server: {
		port: 3000,
	},

	devToolbar: {
		enabled: false,
	},

	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [react(), icon()],
});
