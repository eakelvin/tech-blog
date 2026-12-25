function apiBaseUrl(): string {
  const base = process.env.API_URL;
  if (!base) {
    throw new Error("API_URL is not set. Copy web/.env.example to web/.env.local.");
  }
  return base;
}

export async function apiGet<T>(path: string, searchParams?: Record<string, string>): Promise<T> {
  const url = new URL(path, apiBaseUrl());
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      url.searchParams.set(key, value);
    }
  }

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`API request failed (${res.status}) for ${path}.`);
  }
  return res.json() as Promise<T>;
}
