"use client";

import { useMemo, useState } from "react";

import { ConditionFilterControl } from "@/components/gallery/ConditionFilter";
import { ItemCard } from "@/components/gallery/ItemCard";
import { ViewTabs, type GalleryView } from "@/components/layout/ViewTabs";
import type { ConditionFilter } from "@/lib/pricing";
import type { GalleryItem } from "@/lib/queries";

function monthLabel(iso: string) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "America/Chicago",
  });
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [view, setView] = useState<GalleryView>("all");
  const [condition, setCondition] = useState<ConditionFilter>("Any");

  const monthGroups = useMemo(() => {
    const map = new Map<string, GalleryItem[]>();
    for (const item of items) {
      const key = monthLabel(item.createdAt);
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [items]);

  const categoryGroups = useMemo(() => {
    const map = new Map<string, GalleryItem[]>();
    for (const item of items) {
      const key = item.categoryName || "Uncategorized";
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [items]);

  return (
    <div id="gallery" className="min-w-0 flex-1">
      <ViewTabs view={view} onChange={setView} />
      <div className="mt-3">
        <ConditionFilterControl value={condition} onChange={setCondition} />
      </div>

      {view === "all" ? (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <ItemCard
              key={item.id}
              item={item}
              conditionFilter={condition}
              style={{ animationDelay: `${100 + index * 40}ms` }}
            />
          ))}
        </div>
      ) : null}

      {view === "month" ? (
        <div className="mt-4 space-y-8">
          {monthGroups.map(([label, group]) => (
            <section key={label}>
              <h2 className="mb-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--espresso)]">
                {label}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {group.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    conditionFilter={condition}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}

      {view === "categories" ? (
        <div className="mt-4 space-y-8">
          {categoryGroups.map(([label, group]) => (
            <section key={label}>
              <h2 className="mb-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--espresso)]">
                {label}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {group.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    conditionFilter={condition}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </div>
  );
}
