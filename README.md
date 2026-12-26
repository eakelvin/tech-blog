# AI & tech news blog

Two folders. The site reads stories and categories from the API. The API reads them from Neon Postgres.

- `web/` Next.js site. `getStories()` and `getCategories()` call the API.
- `api/` Node + TypeScript server. `/api/stories` and `/api/categories` query Neon.

Local development uses the Neon `dev` branch. The `production` branch is left unchanged.

## Setup

Install [pnpm](https://pnpm.io/) and the [Neon CLI](https://neon.com/docs/cli/install), then:

```bash
cd api && pnpm install && cp .env.example .env
npx neon@latest checkout dev
pnpm run db:migrate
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
