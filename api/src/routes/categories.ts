import { Router } from "express";
import { listCategories } from "../db/stories.js";

export const categoriesRouter = Router();

categoriesRouter.get("/", async (_req, res) => {
  res.json(await listCategories());
});
