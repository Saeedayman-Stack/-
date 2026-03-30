"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PropertyCard from "@/components/property/PropertyCard";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const DEMO_PROPERTIES = [
  {
    id: "1",
    title: "Celestial Heights Penthouse",
    slug: "celestial-heights-penthouse",
    price: 12500000,
    listing_type: "sale",
    property_type: "apartment",
    city: "New York",
    district: "Manhattan",
    bedrooms: 5,
    bathrooms: 6,
    size_sqm: 650,
    cover_image_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    featured: true,
  },
  {
    id: "2",
    title: "Azure Shoreline Villa",
    slug: "azure-shoreline-villa",
    price: 8900000,
    listing_type: "sale",
    property_type: "villa",
    city: "Dubai",
    district: "Palm Jumeirah",
    bedrooms: 6,
    bathrooms: 7,
    size_sqm: 1200,
    cover_image_url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    featured: true,
  },
  {
    id: "3",
    title: "The Gilded Glass Mansion",
    slug: "the-gilded-glass-mansion",
    price: 45000000,
    listing_type: "sale",
    property_type: "villa",
    city: "London",
    district: "Kensington",
    bedrooms: 8,
    bathrooms: 10,
    size_sqm: 2500,
    cover_image_url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800",
    featured: true,
  },
];

const PropertiesPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block"
            >
              Discover
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-serif font-bold text-white mb-6"
            >
              Exclusive <span className="text-luxury-gold italic">Collections</span>
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 text-lg max-w-xl"
            >
                Browse through our portfolio of premium properties across the most iconic locations.
            </motion.p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-12">
            <div className="flex-1 min-w-[300px] relative">
                <Input
                    placeholder="Search properties..."
                    className="pl-12 py-6 bg-luxury-slate border-luxury-slate/50 text-white rounded-xl focus:ring-luxury-gold"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            </div>
            <Button
                variant="secondary"
                className="py-6 px-8 rounded-xl flex items-center gap-2 border border-luxury-slate"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
                <SlidersHorizontal size={18} />
                Filters
            </Button>
            <div className="flex items-center gap-2 bg-luxury-slate px-4 py-3 rounded-xl border border-luxury-slate">
                <span className="text-sm text-gray-400">Sort by:</span>
                <select className="bg-transparent text-white text-sm outline-none cursor-pointer">
                    <option className="bg-luxury-charcoal">Newest First</option>
                    <option className="bg-luxury-charcoal">Price: Low to High</option>
                    <option className="bg-luxury-charcoal">Price: High to Low</option>
                </select>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEMO_PROPERTIES.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default PropertiesPage;
