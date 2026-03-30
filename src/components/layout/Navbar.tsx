"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = ({ settings }: { settings?: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Properties", href: "/properties" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const siteName = settings?.site_name || "LUXEESTATE";
  const nameParts = siteName.split(/(?=[A-Z])/); // Simple split by uppercase
  const firstName = nameParts[0] || "LUXE";
  const secondName = nameParts.slice(1).join("") || "ESTATE";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-luxury-charcoal/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-luxury-gold flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <Home className="text-white w-5 h-5" />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tighter text-white uppercase">
            {firstName}<span className="text-luxury-gold">{secondName}</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-luxury-gold",
                pathname === link.href ? "text-luxury-gold" : "text-gray-300"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/admin/login"
            className="text-xs border border-luxury-gold px-4 py-2 rounded-full text-luxury-gold hover:bg-luxury-gold hover:text-white transition-all"
          >
            ADMIN
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-luxury-charcoal border-t border-luxury-slate p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-lg font-medium",
                  pathname === link.href ? "text-luxury-gold" : "text-gray-300"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
             <Link
                href="/admin/login"
                className="text-lg text-luxury-gold"
                onClick={() => setIsOpen(false)}
              >
                Admin Login
              </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
