"use client";

import type { ConditionFilter as ConditionFilterValue } from "@/lib/pricing";

const OPTIONS: ConditionFilterValue[] = ["Any", "New", "Used"];

export function ConditionFilterControl({
  value,
  onChange,
}: {
  value: ConditionFilterValue;
  onChange: (value: ConditionFilterValue) => void;
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      role="group"
      aria-label="Condition filter"
    >
      <span className="mr-1 text-xs font-medium uppercase tracking-wide text-[var(--espresso-muted)]">
        Condition
      </span>
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className="pill !px-3 !py-1 text-xs"
          data-active={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
