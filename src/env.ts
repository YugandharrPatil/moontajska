import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

const hasImportMetaEnv =
	typeof import.meta !== "undefined" && typeof import.meta.env !== "undefined";

const getServerEnv = (key: string) =>
	typeof process !== "undefined" && process.env ? process.env[key] : undefined;

export const env = createEnv({
	server: {
		TURSO_DATABASE_URL: z.string().min(1),
		TURSO_API_KEY: z.string().min(1).optional(),
		TURSO_AUTH_TOKEN: z.string().min(1).optional(),
	},
	clientPrefix: "PUBLIC_",
	client: {
		PUBLIC_CAL_LINK: z.string().min(1).default("moontajska/30min"),
		PUBLIC_CAL_ORIGIN: z.url().default("https://cal.com"),
	},
	runtimeEnvStrict: {
		TURSO_DATABASE_URL:
			getServerEnv("TURSO_DATABASE_URL") ??
			(hasImportMetaEnv ? import.meta.env.TURSO_DATABASE_URL : undefined),
		TURSO_API_KEY:
			getServerEnv("TURSO_API_KEY") ??
			(hasImportMetaEnv ? import.meta.env.TURSO_API_KEY : undefined),
		TURSO_AUTH_TOKEN:
			getServerEnv("TURSO_AUTH_TOKEN") ??
			(hasImportMetaEnv ? import.meta.env.TURSO_AUTH_TOKEN : undefined),
		PUBLIC_CAL_LINK: hasImportMetaEnv
			? import.meta.env.PUBLIC_CAL_LINK
			: getServerEnv("PUBLIC_CAL_LINK"),
		PUBLIC_CAL_ORIGIN: hasImportMetaEnv
			? import.meta.env.PUBLIC_CAL_ORIGIN
			: getServerEnv("PUBLIC_CAL_ORIGIN"),
	},
	emptyStringAsUndefined: true,
	skipValidation:
		typeof process !== "undefined" && Boolean(process.env?.SKIP_ENV_VALIDATION),
});
