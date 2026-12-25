import { Router } from "express";
import { CATEGORIES } from "../db/stories.js";

export const categoriesRouter = Router();

categoriesRouter.get("/", (_req, res) => {
  res.json(CATEGORIES);
});
