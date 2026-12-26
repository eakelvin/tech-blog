Build the fetch job for an AI & tech news aggregator blog.

CONTEXT
- Monorepo with two folders: `web/` (Next.js, already done) and `api/` (Node + TypeScript, currently a small fake-data server). Work only in `api/`.
- Database: Neon (Postgres). Use `pg` or `@neondatabase/serverless`. Connection string comes from the `DATABASE_URL` env var. Never hardcode it.
- The job runs every 30 minutes on GitHub Actions. It must be a one-shot script (start, fetch, save, exit), not a server.

WHAT THE JOB DOES
1. Read a list of sources from `api/src/sources.ts`. Each source has: name, slug, feed URL, `official` (true for a company's own blog or a primary source), and optional `defaultCategories`.
2. For each source, download the RSS/Atom feed with a 10-second timeout and parse it with `rss-parser`.
3. For each item, extract: title, link, published date (fall back to now if missing), and a snippet. Strip HTML from the snippet and cut it to about 300 characters. Never store full article text.
4. Clean each link before saving: remove tracking params (utm_*, fbclid, etc.), remove the fragment, and drop a trailing slash.
5. Skip items older than 7 days (so the first run doesn't flood the database).
6. Sort each item into categories using keyword rules in `api/src/categorize.ts` (see below).
7. Insert into Neon. The link is unique, so use `INSERT ... ON CONFLICT (url) DO NOTHING`. Duplicates are silently ignored.
8. Set `verified = true` only if the source is marked `official`.
9. Log a short summary at the end: per source, how many items were fetched, how many were new, and any errors.

ERROR HANDLING
- One broken or slow feed must never stop the others. Catch errors per source, log them, and continue.
- Exit with code 0 even if some sources failed. Exit non-zero only if the database is unreachable.

DATABASE
Create `api/sql/001_init.sql` with:
- table `stories`: id (serial primary key), url (text unique not null), title (text not null), snippet (text), source (text not null), source_slug (text not null), published_at (timestamptz not null), categories (text[] not null), verified (boolean not null default false), created_at (timestamptz default now())
- index on `published_at` descending
- GIN index on `categories`
Add an `npm run migrate` script that runs this file.

CATEGORIES
Slugs: models, robotics, chips, research, products, business, policy, security, software, tech.
- A story can match several categories. Keep all matches.
- Match case-insensitively on title + snippet using a keyword list per category (for example security: ransomware, breach, vulnerability, CVE, zero-day, malware, phishing; chips: GPU, semiconductor, Nvidia, data center; robotics: humanoid, robot, drone).
- Use whole-word matching so "AI" does not match inside other words.
- If nothing matches, use the source's `defaultCategories`, and if there are none, use `tech`.
- Keep all keyword lists in one config object at the top of the file so they are easy to tune.

SOURCES (start with these, find each official feed URL, and test that it returns items)
- AI labs and big tech (official): OpenAI, Anthropic, Google DeepMind, Google AI, Meta AI, Microsoft AI, Nvidia blog, Mistral
- Tech press (not official): The Verge, Ars Technica, TechCrunch, Wired
- Security (not official): BleepingComputer, Krebs on Security, The Hacker News
- Community: Hacker News front page (not official)
Do not invent feed URLs. If a source has no working feed, leave it out and list it in your final report.

GITHUB ACTIONS
Create `.github/workflows/fetch.yml`: runs on cron every 30 minutes and on manual dispatch, uses Node 20, runs `npm ci` and the fetch script inside `api/`, with `DATABASE_URL` from repository secrets.

DELIVER
- All code in TypeScript, strict mode.
- A README section in `api/` with: how to run migrate, how to run the job locally, which env vars are needed.
- A final report listing which sources work, which failed, and anything you were unsure about.
- Do not add AI or model calls. Categorization is rules only for now.