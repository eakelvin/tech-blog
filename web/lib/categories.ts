import { apiGet } from "./api";
import type { Category } from "./types";

export type { Category };

export async function getCategories(): Promise<Category[]> {
  return apiGet<Category[]>("/api/categories");
}
