"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BedDouble, Bath, Square, MapPin, Share2, Printer, Heart, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import React from "react";

// Demo data for now
const PROPERTY = {
  id: "1",
  title: "Celestial Heights Penthouse",
  slug: "celestial-heights-penthouse",
  description: "Experience the pinnacle of luxury living in this architectural masterpiece perched high above the Manhattan skyline. This dual-level penthouse features floor-to-ceiling windows offering 360-degree views of Central Park and the Hudson River. Every detail has been meticulously crafted, from the hand-carved Italian marble floors to the custom-designed lighting fixtures. \n\n The expansive living area flow seamlessly into a professional-grade chef's kitchen, while the master suite serves as a private sanctuary with a spa-like ensuite and a walk-in wardrobe. With private elevator access and a 24/7 concierge, this is not just a home, but a lifestyle statement.",
  price: 12500000,
  listing_type: "sale",
  property_type: "apartment",
  city: "New York",
  district: "Manhattan",
  address: "57th Street, New York, NY 10019",
  bedrooms: 5,
  bathrooms: 6,
  size_sqm: 650,
  floor_number: 82,
  year_built: 2022,
  parking_spaces: 2,
  featured: true,
  images: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1600607687940-4e2a09695d51?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
  ],
  features: [
    "Smart Home System",
    "Private Elevator",
    "Infinity Pool Access",
    "Wine Cellar",
    "Chef's Kitchen",
    "Panoramic Views",
    "24/7 Concierge",
    "Home Theater",
  ],
};

const PropertyDetails = ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = React.use(params);
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => setActiveImage((prev) => (prev + 1) % PROPERTY.images.length);
  const prevImage = () => setActiveImage((prev) => (prev - 1 + PROPERTY.images.length) % PROPERTY.images.length);

  return (
    <div className="pt-24 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Gallery Section */}
          <div className="lg:w-2/3 space-y-6">
            <div className="relative aspect-video rounded-3xl overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={PROPERTY.images[activeImage]}
                    alt={PROPERTY.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-luxury-charcoal/40 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-luxury-charcoal/40 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight size={24} />
              </button>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {PROPERTY.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === activeImage ? "bg-luxury-gold w-6" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {PROPERTY.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                    i === activeImage ? "border-luxury-gold" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`Preview ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>

            <div className="bg-luxury-graphite p-8 rounded-3xl border border-luxury-slate space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-white mb-4">About this Property</h2>
                <p className="text-gray-400 leading-relaxed whitespace-pre-line">{PROPERTY.description}</p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-white mb-6">Property Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { label: "Type", value: PROPERTY.property_type },
                    { label: "Status", value: "Available" },
                    { label: "Year Built", value: PROPERTY.year_built },
                    { label: "Floor", value: PROPERTY.floor_number },
                    { label: "Size", value: `${PROPERTY.size_sqm} m²` },
                    { label: "Bedrooms", value: PROPERTY.bedrooms },
                    { label: "Bathrooms", value: PROPERTY.bathrooms },
                    { label: "Parking", value: PROPERTY.parking_spaces },
                  ].map((detail, index) => (
                    <div key={index}>
                      <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">{detail.label}</p>
                      <p className="text-white font-medium capitalize">{detail.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-white mb-6">Premium Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PROPERTY.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-luxury-gold/20 flex items-center justify-center">
                        <Check size={12} className="text-luxury-gold" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry / Sticky Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            <div className="sticky top-28 space-y-8">
              <div className="bg-luxury-graphite p-8 rounded-3xl border border-luxury-slate space-y-6">
                <div className="flex items-center justify-between">
                  <Badge variant="gold" className="px-4 py-1 uppercase tracking-widest text-[10px]">
                    For {PROPERTY.listing_type}
                  </Badge>
                  <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-full bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-luxury-gold transition-colors">
                      <Share2 size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>

                <div>
                  <h1 className="text-3xl font-serif font-bold text-white mb-2">{PROPERTY.title}</h1>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin size={16} className="text-luxury-gold" />
                    <span className="text-sm">{PROPERTY.address}</span>
                  </div>
                </div>

                <div className="py-6 border-y border-luxury-slate/50">
                  <p className="text-4xl font-serif font-bold text-luxury-gold">
                    {formatPrice(PROPERTY.price)}
                    {PROPERTY.listing_type === 'rent' && <span className="text-base font-sans font-normal text-gray-400 ml-1">/month</span>}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-serif font-bold text-white">Inquire about this property</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full bg-luxury-charcoal border border-luxury-slate/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full bg-luxury-charcoal border border-luxury-slate/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all"
                    />
                    <textarea
                      placeholder="Message"
                      rows={4}
                      className="w-full bg-luxury-charcoal border border-luxury-slate/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-luxury-gold transition-all resize-none"
                    />
                    <Button className="w-full h-12 luxury-button rounded-xl font-bold">
                      Send Inquiry
                    </Button>
                  </div>
                </div>
              </div>

              <div className="bg-luxury-gold/10 p-6 rounded-3xl border border-luxury-gold/20 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-luxury-gold flex items-center justify-center text-white font-serif font-bold text-2xl">
                    JD
                </div>
                <div>
                    <p className="text-white font-bold">Julianne Deville</p>
                    <p className="text-luxury-gold text-sm">Senior Luxury Advisor</p>
                    <p className="text-gray-400 text-xs mt-1 underline cursor-pointer">View Portfolio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
