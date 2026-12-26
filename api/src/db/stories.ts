import { pool } from "./client.js";

export type Story = {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  minutesAgo: number;
  categories: string[];
  verified: boolean;
};

export type Category = {
  slug: string;
  name: string;
};

type StoryRow = {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  minutesAgo: number;
  categories: string[];
  verified: boolean;
};

export async function listCategories(): Promise<Category[]> {
  const { rows } = await pool.query<Category>(
    "SELECT slug, name FROM categories ORDER BY sort_order ASC, name ASC",
  );
  return rows;
}

export async function listStories(category?: string): Promise<Story[]> {
  const { rows } = await pool.query<StoryRow>(
    `SELECT
       s.id,
       s.title,
       s.summary,
       s.source,
       s.url,
       GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (now() - s.published_at)) / 60))::int AS "minutesAgo",
       s.verified,
       COALESCE(
         array_agg(sc.category_slug ORDER BY c.sort_order) FILTER (WHERE sc.category_slug IS NOT NULL),
         '{}'
       ) AS categories
     FROM stories s
     LEFT JOIN story_categories sc ON sc.story_id = s.id
     LEFT JOIN categories c ON c.slug = sc.category_slug
     WHERE $1::text IS NULL
        OR EXISTS (
          SELECT 1
          FROM story_categories x
          WHERE x.story_id = s.id AND x.category_slug = $1
        )
     GROUP BY s.id
     ORDER BY s.published_at DESC`,
    [category ?? null],
  );
  return rows;
}
