import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import StatsSection from "@/components/home/StatsSection";
import { getSiteSettings } from "@/lib/settings";

export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <div className="flex flex-col gap-24 pb-24">
      <Hero settings={settings} />
      <FeaturedProperties />
      <StatsSection />
      {/* Other sections like CTA, About, etc. */}
    </div>
  );
}
