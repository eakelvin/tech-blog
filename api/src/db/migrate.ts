import "dotenv/config";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const sqlDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../sql");

function migrationUrl(): string {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL_UNPOOLED is not set. Run neon env pull in the api folder.");
  }
  return url.replace("sslmode=require", "sslmode=verify-full");
}

const client = new pg.Client({ connectionString: migrationUrl() });
await client.connect();

try {
  const files = (await readdir(sqlDir)).filter((file) => file.endsWith(".sql")).sort();
  for (const file of files) {
    const sql = await readFile(path.join(sqlDir, file), "utf8");
    await client.query(sql);
    console.log(`Applied ${file}`);
  }
} finally {
  await client.end();
}
