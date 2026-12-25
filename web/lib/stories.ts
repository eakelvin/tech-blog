import { apiGet } from "./api";
import type { Story } from "./types";

export type { Story };

// The only place the site gets its stories.
export async function getStories(category?: string): Promise<Story[]> {
  return apiGet<Story[]>("/api/stories", category ? { category } : undefined);
}

export function timeAgo(m: number): string {
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} hr ago`;
  return "Yesterday";
}
