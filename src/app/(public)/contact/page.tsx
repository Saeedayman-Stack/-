import { getSiteSettings } from "@/lib/settings";
import { Mail, Phone, MapPin, Globe, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-40 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-2/5 space-y-12">
            <header className="space-y-4">
              <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold">Contact Us</span>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-white leading-tight">
                Establish <br />
                <span className="text-luxury-gold italic">Contact</span>
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md pt-4">
                Our global advisors are ready to assist you with discretion and expertise.
                We specialize in private viewings and off-market opportunities.
              </p>
            </header>

            <div className="space-y-8 pt-8 border-t border-luxury-slate/30">
               {[
                 { icon: <Mail />, label: "Email Us", value: settings?.contact_email || "concierge@luxeestate.com" },
                 { icon: <Phone />, label: "Call Us", value: settings?.whatsapp_number || "+1 (212) 555-0198" },
                 { icon: <MapPin />, label: "Headquarters", value: "725 5th Ave, New York, NY 10022" },
               ].map((item, i) => (
                 <div key={i} className="flex gap-6 items-center">
                    <div className="w-14 h-14 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold">
                        {item.icon}
                    </div>
                    <div>
                        <p className="text-gray-500 uppercase tracking-widest text-[10px] font-bold mb-1">{item.label}</p>
                        <p className="text-white font-serif font-bold text-xl">{item.value}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="lg:w-3/5">
            <div className="glass-morphism p-10 rounded-3xl border border-luxury-slate/30 shadow-2xl shadow-black/20 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Your Full Name</label>
                        <input
                            placeholder="Johnathan Doe"
                            className="w-full bg-luxury-charcoal border border-luxury-slate rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Email Address</label>
                        <input
                            placeholder="john@doe.com"
                            className="w-full bg-luxury-charcoal border border-luxury-slate rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Subject of Inquiry</label>
                    <select className="w-full bg-luxury-charcoal border border-luxury-slate rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all text-gray-400">
                        <option>Private Viewing Request</option>
                        <option>Off-Market Listings Inquiry</option>
                        <option>Portfolio Management</option>
                        <option>Other Services</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Message</label>
                    <textarea
                        rows={6}
                        placeholder="How can we assist your real estate journey?"
                        className="w-full bg-luxury-charcoal border border-luxury-slate rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all resize-none"
                    />
                </div>
                <Button className="w-full h-16 luxury-button rounded-xl font-bold text-lg shadow-xl shadow-luxury-gold/20">
                    Submit Inquiry
                </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
