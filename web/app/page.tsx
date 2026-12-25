import CategoryTabs from "@/components/CategoryTabs";
import StoryCard from "@/components/StoryCard";
import { getCategories } from "@/lib/categories";
import { getStories, timeAgo } from "@/lib/stories";

export default async function Home({ searchParams }: { searchParams: { c?: string } }) {
  const category = searchParams.c;
  const [categories, all] = await Promise.all([getCategories(), getStories()]);
  const current = categories.find((c) => c.slug === category);
  const stories = current ? all.filter((s) => s.categories.includes(current.slug)) : all;
  const justIn = all.slice(0, 4);

  return (
    <div className="min-h-screen">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-5 md:px-12">
        <div className="font-head text-[26px] font-bold">[BLOG NAME]</div>
        <div className="flex items-center gap-2 text-sm text-soft">
          <span className="inline-block h-[9px] w-[9px] rounded-full bg-live" />
          Live · checked every 30 minutes
        </div>
      </header>
      <CategoryTabs active={category} categories={categories} />
      <main className="flex flex-wrap items-start gap-8 px-6 py-8 md:px-12">
        <section className="flex min-w-0 flex-[1_1_640px] flex-col gap-4">
          {current && <h1 className="font-head text-2xl font-bold">{current.name}</h1>}
          {stories.length === 0 && <p className="text-soft">No stories in this category yet. Check back soon.</p>}
          {stories.map((s) => <StoryCard key={s.id} story={s} categories={categories} />)}
        </section>
        <aside className="flex min-w-[260px] flex-[0_1_340px] flex-col gap-5">
          <div className="rounded-[10px] border border-line bg-white px-5 py-5">
            <h3 className="mb-1 font-head text-[17px] font-bold">Just in</h3>
            <ul>
              {justIn.map((s) => (
                <li key={s.id} className="border-t border-line py-3 text-sm leading-snug">
                  <div className="mb-0.5 text-xs text-mute">{s.source} · {timeAgo(s.minutesAgo)}</div>
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[10px] border border-line bg-white px-5 py-5">
            <h3 className="mb-1 font-head text-[17px] font-bold">Today by category</h3>
            <ul>
              {categories.map((c) => (
                <li key={c.slug} className="flex justify-between py-2 text-sm text-soft">
                  <span>{c.name}</span>
                  <span className="font-semibold">{all.filter((s) => s.categories.includes(c.slug)).length}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}
