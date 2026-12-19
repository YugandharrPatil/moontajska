import { createClient } from "@libsql/client";
import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql";
import { env } from "../env";
import * as schema from "./schema";

const client = createClient({
	url: env.TURSO_DATABASE_URL,
	authToken: env.TURSO_API_KEY ?? env.TURSO_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });
