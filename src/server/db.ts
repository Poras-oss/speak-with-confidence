// The Cloudflare D1 database (tables in /migrations).
import { env } from "cloudflare:workers";

export function db(): D1Database {
  if (!env.DB) throw new Error("The database is not connected (binding DB).");
  return env.DB;
}
