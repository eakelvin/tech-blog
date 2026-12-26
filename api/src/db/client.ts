import pg from "pg";

function databaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set. Run neon env pull in the api folder.");
  }
  // pg 8.23+ warns on sslmode=require. verify-full keeps the same TLS behavior.
  return url.replace("sslmode=require", "sslmode=verify-full");
}

export const pool = new pg.Pool({ connectionString: databaseUrl() });

// Idle connections can drop when Neon scales the compute to zero.
pool.on("error", (error) => {
  console.error("Postgres pool error:", error.message);
});
