"use client";

import {
  FilterIcon,
  SearchIcon,
  SortIcon,
  SparklesIcon,
} from "@/components/ui/icons";

export type GalleryView = "all" | "deals" | "categories" | "collection";

const TABS: { id: GalleryView; label: string }[] = [
  { id: "all", label: "All" },
  { id: "deals", label: "Deals" },
  { id: "categories", label: "Categories" },
  { id: "collection", label: "My Collection" },
];

export function ViewTabs({
  view,
  onChange,
  sortPriorityFirst,
  onToggleSort,
}: {
  view: GalleryView;
  onChange: (view: GalleryView) => void;
  sortPriorityFirst: boolean;
  onToggleSort: () => void;
}) {
  return (
    <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3 pt-4 [animation-delay:80ms]">
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="pill"
            data-active={view === tab.id}
            onClick={() => onChange(tab.id)}
          >
            <SparklesIcon />
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-1 text-[var(--espresso)]">
        <button type="button" className="icon-btn" aria-label="Filter" title="Filter">
          <FilterIcon />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label="Sort by priority"
          aria-pressed={sortPriorityFirst}
          title={
            sortPriorityFirst
              ? "Sorting starred first — click to clear"
              : "Sort starred first"
          }
          data-active={sortPriorityFirst}
          onClick={onToggleSort}
        >
          <SortIcon />
        </button>
        <button type="button" className="icon-btn" aria-label="Search" title="Search">
          <SearchIcon />
        </button>
      </div>
    </div>
  );
}
