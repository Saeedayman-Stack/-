"use client";

import { motion } from "framer-motion";
import PropertyCard from "@/components/property/PropertyCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Demo data for now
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

const FeaturedProperties = () => {
  return (
    <section className="px-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block"
          >
            Our Finest Selections
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white"
          >
            Exquisite <span className="text-luxury-gold italic">Featured Properties</span>
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link href="/properties">
            <Button variant="outline" className="group rounded-full px-8 py-6 h-auto">
              View All Properties
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {DEMO_PROPERTIES.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProperties;
