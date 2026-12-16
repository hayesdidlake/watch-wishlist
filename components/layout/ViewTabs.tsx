"use client";

import {
  FilterIcon,
  SearchIcon,
  SortIcon,
  SparklesIcon,
} from "@/components/ui/icons";

export type GalleryView = "all" | "month" | "categories";

const TABS: { id: GalleryView; label: string }[] = [
  { id: "all", label: "All" },
  { id: "month", label: "By Month" },
  { id: "categories", label: "Categories" },
];

export function ViewTabs({
  view,
  onChange,
}: {
  view: GalleryView;
  onChange: (view: GalleryView) => void;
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
      <div className="flex items-center gap-1 text-[var(--espresso-soft)]">
        <button type="button" className="icon-btn" aria-label="Filter">
          <FilterIcon />
        </button>
        <button type="button" className="icon-btn" aria-label="Sort">
          <SortIcon />
        </button>
        <button type="button" className="icon-btn" aria-label="Search">
          <SearchIcon />
        </button>
      </div>
    </div>
  );
}
