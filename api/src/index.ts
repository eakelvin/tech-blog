import "dotenv/config";
import express from "express";
import { categoriesRouter } from "./routes/categories.js";
import { storiesRouter } from "./routes/stories.js";

const PORT = Number(process.env.PORT ?? 4000);
const app = express();

app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});
app.use(express.json());

app.use("/api/categories", categoriesRouter);
app.use("/api/stories", storiesRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Server don dey aKtice. Try /api/stories or /api/categories." });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
