import Link from "next/link";
import type { Category } from "@/lib/categories";

export default function CategoryTabs({ active, categories }: { active?: string; categories: Category[] }) {
  const tabs = [{ slug: "", name: "All" }, ...categories];
  return (
    <nav aria-label="Categories" className="flex gap-1 overflow-x-auto border-b border-line px-6 py-3 md:px-12">
      {tabs.map((t) => {
        const on = (active ?? "") === t.slug;
        return (
          <Link
            key={t.slug}
            href={t.slug ? `/?c=${t.slug}` : "/"}
            aria-current={on ? "page" : undefined}
            className={`whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold no-underline ${
              on ? "bg-ink !text-white" : "!text-soft hover:bg-line"
            }`}
          >
            {t.name}
          </Link>
        );
      })}
    </nav>
  );
}
