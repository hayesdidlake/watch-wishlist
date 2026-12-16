import { BookmarkIcon, GiftIcon, SparklesIcon } from "@/components/ui/icons";
import { formatUsdFromCents } from "@/lib/money";
import type { GalleryItem } from "@/lib/queries";

export function Sidebar({ bought }: { bought: GalleryItem[] }) {
  return (
    <aside className="animate-fade-up flex w-full flex-col gap-4 lg:w-[280px] lg:shrink-0 [animation-delay:140ms]">
      <section className="soft-card p-4">
        <h2 className="mb-3 text-sm font-semibold tracking-wide text-[var(--espresso-muted)]">
          Databases
        </h2>
        <ul className="space-y-2">
          <li>
            <a
              href="#gallery"
              className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-medium transition-colors hover:bg-[var(--parchment-soft)]"
            >
              <BookmarkIcon className="h-4 w-4 text-[var(--espresso-soft)]" />
              Categories
            </a>
          </li>
          <li>
            <a
              href="#gallery"
              className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-medium transition-colors hover:bg-[var(--parchment-soft)]"
            >
              <GiftIcon className="h-4 w-4 text-[var(--espresso-soft)]" />
              Items
            </a>
          </li>
        </ul>
      </section>

      <section className="soft-card p-4">
        <h2 className="mb-3 text-sm font-semibold tracking-wide text-[var(--espresso-muted)]">
          Quick Actions
        </h2>
        <div className="flex flex-col gap-2">
          <button type="button" className="pill w-full justify-center" disabled title="Phase 2">
            + New Category
          </button>
          <button type="button" className="pill w-full justify-center" disabled title="Phase 2">
            + New Item
          </button>
        </div>
      </section>

      <section className="soft-card p-4">
        <h2 className="mb-3 text-sm font-semibold tracking-wide text-[var(--espresso-muted)]">
          Bought
        </h2>
        <button type="button" className="pill mb-3">
          <SparklesIcon />
          Bought
        </button>
        {bought.length === 0 ? (
          <p className="text-sm text-[var(--espresso-muted)]">No purchases yet.</p>
        ) : (
          <ul className="space-y-2">
            {bought.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <span className="truncate">{item.name}</span>
                <span className="shrink-0 text-[var(--espresso-muted)]">
                  {formatUsdFromCents(item.pricePaidCents)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
}
