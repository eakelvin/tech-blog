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

export const CATEGORIES = [
  { slug: "models", name: "Models & releases" },
  { slug: "robotics", name: "Robotics & hardware" },
  { slug: "chips", name: "Chips & infrastructure" },
  { slug: "research", name: "Research" },
  { slug: "products", name: "Products & tools" },
  { slug: "business", name: "Business" },
  { slug: "policy", name: "Policy & safety" },
  { slug: "tech", name: "Wider tech" },
];

const S = "Short summary written by the model goes here, so visitors know what happened without leaving the page.";

// Fake data for now. Later this module reads from Neon instead.
export const STORIES: Story[] = [
  { id: "1", title: "[SAMPLE] A new humanoid robot is announced for home use", summary: S, source: "Source name", url: "#", minutesAgo: 12, categories: ["robotics", "products"], verified: true },
  { id: "2", title: "[SAMPLE] A chipmaker raises a new round to expand data centers", summary: "Cross-listed: this story appears under both Chips & infrastructure and Business.", source: "Source name", url: "#", minutesAgo: 38, categories: ["chips", "business"], verified: true },
  { id: "3", title: "[SAMPLE] A coding assistant adds a new editor feature", summary: S, source: "Source name", url: "#", minutesAgo: 45, categories: ["products", "models"], verified: true },
  { id: "4", title: "[SAMPLE] A new model version ships with a larger context window", summary: S, source: "Source name", url: "#", minutesAgo: 180, categories: ["models"], verified: true },
  { id: "5", title: "[SAMPLE] Lawmakers publish a draft proposal on AI oversight", summary: S, source: "Source name", url: "#", minutesAgo: 300, categories: ["policy"], verified: true },
  { id: "6", title: "[SAMPLE] A data center power deal is signed", summary: S, source: "Source name", url: "#", minutesAgo: 400, categories: ["chips", "business"], verified: true },
  { id: "7", title: "[SAMPLE] A robot dog gets a major software update", summary: S, source: "Source name", url: "#", minutesAgo: 700, categories: ["robotics"], verified: true },
  { id: "8", title: "[SAMPLE] A lawsuit over training data moves forward", summary: "Found via search and not yet confirmed by an official source, so it carries no Verified badge.", source: "Source name", url: "#", minutesAgo: 900, categories: ["policy", "business"], verified: false },
  { id: "9", title: "[SAMPLE] A new paper reports a faster way to train small models", summary: S, source: "Source name", url: "#", minutesAgo: 1500, categories: ["research"], verified: false },
  { id: "10", title: "[SAMPLE] A big tech company reorganizes its devices team", summary: S, source: "Source name", url: "#", minutesAgo: 1700, categories: ["tech"], verified: true },
];
