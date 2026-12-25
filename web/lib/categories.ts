import { Category } from "./types";
const API_URL = process.env.API_URL;

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(new URL("/api/categories", API_URL), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch categories from the api (${res.status}).`);
  }
  return res.json() as Promise<Category[]>;
}
