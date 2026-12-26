import { Router } from "express";
import { listStories } from "../db/stories.js";

export const storiesRouter = Router();

storiesRouter.get("/", async (req, res) => {
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  res.json(await listStories(category));
});
