import "dotenv/config";
import express from "express";
import { pool } from "./db/client.js";
import { categoriesRouter } from "./routes/categories.js";
import { storiesRouter } from "./routes/stories.js";

const PORT = Number(process.env.PORT ?? 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? "*";
const app = express();

app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", CORS_ORIGIN);
  next();
});
app.use(express.json());

app.get("/health", async (_req, res) => {
  const { rows } = await pool.query<{ database: string; version: string }>(
    "SELECT current_database() AS database, version() AS version",
  );
  res.json({ ok: true, database: rows[0]?.database, version: rows[0]?.version });
});

app.use("/api/categories", categoriesRouter);
app.use("/api/stories", storiesRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found. Try /api/stories or /api/categories." });
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
