export const CATEGORIES = [
  { slug: "models", name: "Models & releases" },
  { slug: "robotics", name: "Robotics & hardware" },
  { slug: "chips", name: "Chips & infrastructure" },
  { slug: "research", name: "Research" },
  { slug: "products", name: "Products & tools" },
  { slug: "business", name: "Business" },
  { slug: "policy", name: "Policy & safety" },
  { slug: "tech", name: "Wider tech" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
