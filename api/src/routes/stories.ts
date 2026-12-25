import { Router } from "express";
import { STORIES } from "../db/stories.js";

export const storiesRouter = Router();

storiesRouter.get("/", (req, res) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const list = STORIES.filter((s) => !category || s.categories.includes(category)).sort(
    (a, b) => a.minutesAgo - b.minutesAgo,
  );
  res.json(list);
});
