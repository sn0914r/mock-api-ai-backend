import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

const dbUrl = process.env.DATABASE_URL ?? "";
const disableSsl =
  dbUrl.includes("localhost") ||
  dbUrl.includes("127.0.0.1") ||
  dbUrl.includes("sslmode=disable");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: disableSsl ? false : { rejectUnauthorized: false },
});

export const db = drizzle(pool);
