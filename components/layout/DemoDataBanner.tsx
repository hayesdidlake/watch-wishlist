export function DemoDataBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div
      className="mb-4 rounded-xl border border-[var(--card-border)] bg-[rgba(63,44,34,0.06)] px-4 py-2.5 text-sm font-medium text-[var(--espresso)]"
      role="status"
    >
      Demo data — placeholder listings until the first real price-adapter run
      (Phase 3).
    </div>
  );
}
