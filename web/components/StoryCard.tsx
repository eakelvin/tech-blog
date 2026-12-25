import { timeAgo } from "@/lib/stories";
import type { Category, Story } from "@/lib/types";

export default function StoryCard({ story, categories }: { story: Story; categories: Category[] }) {
  const tags = story.categories
    .map((slug) => categories.find((c) => c.slug === slug)?.name)
    .filter((name): name is string => Boolean(name));
  return (
    <article className="flex flex-col gap-2.5 rounded-[10px] border border-line bg-white px-6 py-5">
      <div className="flex flex-wrap items-center gap-2">
        {story.minutesAgo < 60 && (
          <span className="rounded bg-live px-2 py-0.5 text-xs font-bold tracking-wide text-white">NEW</span>
        )}
        {story.verified && (
          <span className="rounded border border-ok px-2 py-0.5 text-xs font-semibold text-ok">Verified</span>
        )}
        {tags.map((t) => (
          <span key={t} className="rounded-full border border-[#C9C6BC] px-2.5 py-0.5 text-xs font-semibold text-soft">
            {t}
          </span>
        ))}
      </div>
      <h2 className="font-head text-[22px] font-bold leading-tight">{story.title}</h2>
      <p className="max-w-prose text-[15px] leading-relaxed text-soft">{story.summary}</p>
      <div className="flex items-center justify-between text-[13px] text-mute">
        <span>{story.source} · {timeAgo(story.minutesAgo)}</span>
        <a href={story.url} className="font-semibold" rel="noopener noreferrer">
          Read at source
        </a>
      </div>
    </article>
  );
}
