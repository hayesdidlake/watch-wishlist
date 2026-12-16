import Link from "next/link";

import { formatUsdFromCents } from "@/lib/money";
import type { GalleryItem } from "@/lib/queries";

const SLOTS = ["Everyday", "Dress", "Sport"] as const;

export function MyCollection({ bought }: { bought: GalleryItem[] }) {
  const total = bought.reduce((sum, item) => sum + (item.pricePaidCents ?? 0), 0);

  return (
    <div className="mt-4 space-y-6">
      <div className="soft-card flex flex-wrap items-end justify-between gap-3 p-5">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--espresso)]">
            My Collection
          </h2>
          <p className="mt-1 text-sm text-[var(--espresso-soft)]">
            One slot each for Everyday, Dress, and Sport.
          </p>
        </div>
        <p className="text-lg font-bold tabular-nums text-[var(--espresso)]">
          Total {formatUsdFromCents(total)}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {SLOTS.map((role) => {
          const item =
            bought.find((b) => b.roleTag === role) ??
            null;
          return (
            <section key={role} className="soft-card flex flex-col p-4">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--espresso-soft)]">
                {role}
              </h3>
              {item ? (
                <Link
                  href={`/items/${item.id}`}
                  className="mt-3 flex flex-1 flex-col gap-2"
                >
                  <div className="aspect-square rounded-xl bg-[var(--parchment-soft)] p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl ?? "/watches/placeholder.svg"}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="font-semibold text-[var(--espresso)]">{item.name}</p>
                  <p className="text-sm tabular-nums text-[var(--espresso-soft)]">
                    Paid {formatUsdFromCents(item.pricePaidCents)}
                  </p>
                </Link>
              ) : (
                <p className="mt-6 text-sm text-[var(--espresso-muted)]">
                  Empty slot — mark a {role} watch as bought.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
