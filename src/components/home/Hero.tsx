"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";

const HeroScene = dynamic(() => import("../three/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-luxury-charcoal" />,
});

const Hero = ({ settings }: { settings?: any }) => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 px-6 overflow-hidden">
      <HeroScene />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
            Premium Real Estate
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-[1.1]">
            {settings?.hero_title || (
              <>
                Find Your Dream <br />
                <span className="text-luxury-gold italic">Luxury Sanctuary</span>
              </>
            )}
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            {settings?.hero_subtitle || "Curated collections of the world's most exceptional properties. Elegance, privacy, and architectural mastery in every detail."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-morphism p-2 rounded-2xl flex flex-col md:flex-row items-center gap-2 max-w-2xl mx-auto"
        >
          <div className="flex items-center gap-3 bg-luxury-charcoal px-4 py-3 rounded-xl flex-1 w-full border border-luxury-slate">
            <Search className="text-luxury-gold" size={20} />
            <input
              type="text"
              placeholder="Search by location, property name..."
              className="bg-transparent border-none outline-none text-white w-full text-sm"
            />
          </div>
          <div className="flex items-center gap-3 bg-luxury-charcoal px-4 py-3 rounded-xl w-full md:w-auto border border-luxury-slate">
            <MapPin className="text-luxury-gold" size={20} />
            <select className="bg-transparent border-none outline-none text-white text-sm">
              <option className="bg-luxury-charcoal">All Cities</option>
              <option className="bg-luxury-charcoal">New York</option>
              <option className="bg-luxury-charcoal">Dubai</option>
              <option className="bg-luxury-charcoal">London</option>
            </select>
          </div>
          <Button className="w-full md:w-auto h-12 px-8 luxury-button rounded-xl font-bold">
            Search
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-luxury-gold to-transparent" />
        <span className="text-[10px] text-gray-500 uppercase tracking-widest">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
