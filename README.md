# AI & tech news blog

Two folders. The site reads stories and categories from the API.

- `web/` Next.js site. `getStories()` and `getCategories()` call the API.
- `api/` Node + TypeScript server. Sample data is served at `/api/stories` and `/api/categories`.

The API still uses sample stories. Neon and live sources are not connected yet.

## Setup

Install [pnpm](https://pnpm.io/), then:

```bash
cd api && pnpm install && cp .env.example .env
cd ../web && pnpm install && cp .env.example .env.local
```

## Run

Start the API first:

```bash
cd api && pnpm run dev      # http://localhost:4000/api/stories
```

Then the site:

```bash
cd web && pnpm run dev      # http://localhost:3000
```

`API_URL` in `web/.env.local` must point at the running API.

## Production build

```bash
cd api && pnpm run build && pnpm start
cd web && pnpm run build && pnpm start
```
