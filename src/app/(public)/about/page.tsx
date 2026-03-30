import { getSiteSettings } from "@/lib/settings";

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-40 pb-24 px-6 min-h-screen flex flex-col items-center">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <header className="space-y-4">
          <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold">Our Philosophy</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            Curating Life's <br />
            <span className="text-luxury-gold italic text-6xl">Grandest Moments</span>
          </h1>
        </header>

        <div className="grid md:grid-cols-2 gap-12 text-left pt-12 border-t border-luxury-slate/30">
          <p className="text-gray-400 text-lg leading-relaxed">
            Founded on the principles of architectural integrity and discretion,
            <span className="text-white font-serif font-bold px-1">{settings?.site_name || "LUXEESTATE"}</span>
            has become the world's most trusted advisor for high-net-worth individuals
            seeking the extraordinary. We don't just sell properties; we facilitate
            the acquisition of legacies.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed">
            Our global network spans from the penthouse towers of Manhattan to the
            private islands of the Maldives. Each listing in our portfolio is
            hand-selected for its unique design language, historical significance,
            or unparalleled geographical positioning.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
          {[
            { label: "Founded", value: "2008" },
            { label: "Global Offices", value: "12" },
            { label: "Expert Advisors", value: "150+" },
            { label: "Billion Sold", value: "$4.2B" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-serif font-bold text-white mb-2">{stat.value}</p>
              <p className="text-luxury-gold uppercase tracking-widest text-[10px] font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
