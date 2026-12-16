"use client";

import { useMemo, useState } from "react";

import { ConditionFilterControl } from "@/components/gallery/ConditionFilter";
import { ItemCard } from "@/components/gallery/ItemCard";
import { MyCollection } from "@/components/gallery/MyCollection";
import {
  RoleFilterControl,
  type RoleFilter,
} from "@/components/gallery/RoleFilter";
import { ViewTabs, type GalleryView } from "@/components/layout/ViewTabs";
import { isDealVsReference } from "@/lib/deals";
import type { ConditionFilter } from "@/lib/pricing";
import type { GalleryItem } from "@/lib/queries";

export function Gallery({
  items,
  bought,
}: {
  items: GalleryItem[];
  bought: GalleryItem[];
}) {
  const [view, setView] = useState<GalleryView>("all");
  const [condition, setCondition] = useState<ConditionFilter>("Any");
  const [role, setRole] = useState<RoleFilter>("All");
  const [sortPriorityFirst, setSortPriorityFirst] = useState(false);

  const hasWatches = items.some(
    (item) => item.categoryName.toLowerCase() === "watches",
  );

  const filtered = useMemo(() => {
    let list = [...items];
    if (role !== "All") {
      list = list.filter((item) => item.roleTag === role);
    }
    if (view === "deals") {
      list = list.filter((item) =>
        isDealVsReference(item.listings, item.referencePriceCents, condition),
      );
    }
    if (sortPriorityFirst) {
      list.sort((a, b) => Number(b.priority) - Number(a.priority));
    }
    return list;
  }, [items, role, view, condition, sortPriorityFirst]);

  const categoryGroups = useMemo(() => {
    const map = new Map<string, GalleryItem[]>();
    for (const item of filtered) {
      const key = item.categoryName || "Uncategorized";
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [filtered]);

  return (
    <div id="gallery" className="min-w-0 flex-1">
      <ViewTabs
        view={view}
        onChange={setView}
        sortPriorityFirst={sortPriorityFirst}
        onToggleSort={() => setSortPriorityFirst((v) => !v)}
      />
      {view !== "collection" ? (
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <ConditionFilterControl value={condition} onChange={setCondition} />
          <RoleFilterControl
            value={role}
            onChange={setRole}
            visible={hasWatches}
          />
        </div>
      ) : null}

      {view === "collection" ? <MyCollection bought={bought} /> : null}

      {view === "all" || view === "deals" ? (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.length === 0 ? (
            <p className="text-sm font-medium text-[var(--espresso-soft)]">
              {view === "deals"
                ? "No deals for this filter."
                : "No items yet."}
            </p>
          ) : (
            filtered.map((item, index) => (
              <ItemCard
                key={item.id}
                item={item}
                conditionFilter={condition}
                style={{ animationDelay: `${100 + index * 40}ms` }}
              />
            ))
          )}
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
