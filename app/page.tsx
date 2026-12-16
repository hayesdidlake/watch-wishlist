import { Gallery } from "@/components/gallery/Gallery";
import { Banner } from "@/components/layout/Banner";
import { DemoDataBanner } from "@/components/layout/DemoDataBanner";
import { EditableTitle } from "@/components/layout/EditableTitle";
import { Sidebar } from "@/components/layout/Sidebar";
import {
  getBoughtItems,
  getCategories,
  getSettings,
  getWantedItems,
  hasRealAdapterRun,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSettings();
  const items = getWantedItems();
  const bought = getBoughtItems();
  const categories = getCategories();
  const showDemoBanner = !hasRealAdapterRun();

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
      <DemoDataBanner show={showDemoBanner} />
      <Banner
        imageUrl={settings.bannerImageUrl ?? "/banner-placeholder.svg"}
        pageTitle={settings.pageTitle}
      />
      <EditableTitle initialTitle={settings.pageTitle} />
      <div className="mt-2 flex flex-col gap-6 lg:flex-row lg:items-start">
        <Gallery items={items} bought={bought} />
        <Sidebar bought={bought} categories={categories} />
      </div>
    </main>
  );
}
