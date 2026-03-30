import Link from "next/link";
import { Home, Mail, Phone, MapPin } from "lucide-react";

const Footer = ({ settings }: { settings?: any }) => {
  const siteName = settings?.site_name || "LUXEESTATE";
  const nameParts = siteName.split(/(?=[A-Z])/);
  const firstName = nameParts[0] || "LUXE";
  const secondName = nameParts.slice(1).join("") || "ESTATE";

  return (
    <footer className="bg-luxury-graphite border-t border-luxury-slate pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
             <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-luxury-gold flex items-center justify-center">
                <Home className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tighter text-white uppercase">
                {firstName}<span className="text-luxury-gold">{secondName}</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Redefining luxury real estate with architectural mastery and unmatched service since 2008.
            </p>
            <div className="flex gap-4">
                <button className="w-10 h-10 rounded-full bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-luxury-gold transition-colors">
                    <span className="text-xs font-bold">IG</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-luxury-gold transition-colors">
                    <span className="text-xs font-bold">TW</span>
                </button>
                <button className="w-10 h-10 rounded-full bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-luxury-gold transition-colors">
                    <span className="text-xs font-bold">LN</span>
                </button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-8 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4">
                {['Properties', 'About Us', 'Contact', 'Terms', 'Privacy Policy'].map((item) => (
                    <li key={item}>
                        <Link href="#" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm">{item}</Link>
                    </li>
                ))}
            </ul>
          </div>

          <div>
             <h4 className="text-white font-serif font-bold text-lg mb-8 uppercase tracking-widest text-xs">Our Locations</h4>
             <ul className="space-y-4">
                {['Manhattan, NY', 'Palm Jumeirah, Dubai', 'Mayfair, London', 'Bel-Air, Los Angeles'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-400 text-sm">
                        <MapPin size={14} className="text-luxury-gold" />
                        {item}
                    </li>
                ))}
            </ul>
          </div>

          <div className="space-y-6">
             <h4 className="text-white font-serif font-bold text-lg mb-8 uppercase tracking-widest text-xs">Newsletter</h4>
             <p className="text-gray-400 text-sm">Subscribe to receive exclusive off-market listings.</p>
             <div className="relative">
                <input
                    placeholder="Your Email"
                    className="w-full bg-luxury-charcoal border border-luxury-slate rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-luxury-gold font-bold text-xs uppercase tracking-widest px-2 py-1">Join</button>
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-luxury-slate flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-gray-500 text-xs">© 2024 LuxeEstate Premium Realty. All rights reserved.</p>
            <div className="flex gap-8 text-gray-500 text-xs">
                <span>Designed for Excellence</span>
                <span>Production Ready</span>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
