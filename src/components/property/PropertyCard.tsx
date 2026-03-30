"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BedDouble, Bath, Square, MapPin, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    slug: string;
    price: number;
    listing_type: string;
    property_type: string;
    city: string;
    district: string;
    bedrooms: number;
    bathrooms: number;
    size_sqm: number;
    cover_image_url: string;
    featured: boolean;
  };
  index: number;
}

const PropertyCard = ({ property, index }: PropertyCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className="group relative bg-luxury-graphite rounded-3xl overflow-hidden border border-luxury-slate/30 property-card-hover shadow-2xl shadow-black/20"
    >
      <Link href={`/properties/${property.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.cover_image_url || "https://images.unsplash.com/photo-1600585154340-be6199f7c009?auto=format&fit=crop&q=80&w=800"}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {property.featured && (
              <Badge variant="gold" className="uppercase tracking-widest text-[10px]">
                Featured
              </Badge>
            )}
            <Badge variant="outline" className="uppercase tracking-widest text-[10px] bg-luxury-charcoal/50 backdrop-blur-md">
              For {property.listing_type}
            </Badge>
          </div>
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-luxury-charcoal/50 backdrop-blur-md flex items-center justify-center text-white hover:text-red-500 transition-colors">
            <Heart size={20} />
          </button>
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal to-transparent opacity-60" />
          <div className="absolute bottom-4 left-4">
             <p className="text-2xl font-serif font-bold text-white">
                {formatPrice(property.price)}
                {property.listing_type === 'rent' && <span className="text-sm font-sans font-normal text-gray-300 ml-1">/mo</span>}
             </p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-1 text-luxury-gold mb-2">
            <MapPin size={14} />
            <span className="text-xs uppercase tracking-wider">{property.district}, {property.city}</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-white mb-4 line-clamp-1 group-hover:text-luxury-gold transition-colors">
            {property.title}
          </h3>
          <div className="flex items-center justify-between py-4 border-t border-luxury-slate">
            <div className="flex items-center gap-2 text-gray-400">
              <BedDouble size={18} className="text-luxury-gold" />
              <span className="text-sm">{property.bedrooms} Bed</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Bath size={18} className="text-luxury-gold" />
              <span className="text-sm">{property.bathrooms} Bath</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Square size={18} className="text-luxury-gold" />
              <span className="text-sm">{property.size_sqm} m²</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
