# AI & tech news blog

Two independent folders. Each one runs and exports on its own.

- `web/` Next.js site. Loads stories and categories from the api through `web/lib/stories.ts` and `web/lib/categories.ts`.
- `api/` Node + TypeScript server with fake data at `/api/stories` and `/api/categories`.

Run the site:

    cd web && npm install && npm run dev      # http://localhost:3000

Run the api:

    cd api && npm install && npm run dev      # http://localhost:4000/api/stories

`getStories()` in `web/lib/stories.ts` is the one place the site gets its data.
When the api talks to Neon, that function keeps calling the api and nothing else on the site needs to change.

