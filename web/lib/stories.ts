import { CATEGORIES, type CategorySlug } from "./categories";

export type Story = {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  minutesAgo: number;
  categories: CategorySlug[]; // a story can live in several categories
  verified: boolean; // true = confirmed by an official source or feed
};

const API_URL = process.env.API_URL ?? "http://localhost:4000";

// The only place the site gets its data.
export async function getStories(category?: string): Promise<Story[]> {
  const url = new URL("/api/stories", API_URL);
  if (category && CATEGORIES.some((c) => c.slug === category)) {
    url.searchParams.set("category", category);
  }

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch stories from the api (${res.status}).`);
  }
  return res.json() as Promise<Story[]>;
}

export function timeAgo(m: number): string {
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} hr ago`;
  return "Yesterday";
}
