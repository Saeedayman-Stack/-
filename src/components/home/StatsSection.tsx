"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Completed Projects", value: "250+" },
  { label: "Satisfied Clients", value: "1,200+" },
  { label: "Awards Won", value: "35" },
  { label: "Years Experience", value: "15+" },
];

const StatsSection = () => {
  return (
    <section className="bg-luxury-slate py-24 px-6 w-full border-y border-luxury-slate">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-luxury-gold">
                {stat.value}
              </h3>
              <p className="text-gray-400 uppercase tracking-widest text-xs font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
