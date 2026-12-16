"use client";

export type RoleFilter = "All" | "Everyday" | "Dress" | "Sport";

const OPTIONS: RoleFilter[] = ["All", "Everyday", "Dress", "Sport"];

export function RoleFilterControl({
  value,
  onChange,
  visible,
}: {
  value: RoleFilter;
  onChange: (value: RoleFilter) => void;
  visible: boolean;
}) {
  if (!visible) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      role="group"
      aria-label="Watch role filter"
    >
      <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-[var(--espresso-soft)]">
        Role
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
