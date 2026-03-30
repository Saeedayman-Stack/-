"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Settings,
  LogOut,
  PlusCircle,
  ChevronRight,
  TrendingUp,
  Users,
  Eye,
  CheckCircle2,
  Clock,
  ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const AdminDashboard = () => {
  const pathname = usePathname();

  const stats = [
    { label: "Active Listings", value: "24", icon: Building2, color: "text-blue-500", trend: "+2 this week" },
    { label: "Total Inquiries", value: "148", icon: MessageSquare, color: "text-purple-500", trend: "+12 new" },
    { label: "Views (30d)", value: "12.5k", icon: Eye, color: "text-emerald-500", trend: "+15%" },
    { label: "Conversion Rate", value: "3.2%", icon: TrendingUp, color: "text-luxury-gold", trend: "+0.4%" },
  ];

  const recentInquiries = [
    { name: "Robert Fox", email: "robert@example.com", property: "Celestial Heights Penthouse", status: "new", date: "2 hours ago" },
    { name: "Jane Cooper", email: "jane@example.com", property: "Azure Shoreline Villa", status: "contacted", date: "5 hours ago" },
    { name: "Guy Hawkins", email: "guy@example.com", property: "The Gilded Glass Mansion", status: "new", date: "1 day ago" },
  ];

  return (
    <div className="flex min-h-screen bg-luxury-charcoal">
      {/* Sidebar */}
      <aside className="w-64 border-r border-luxury-slate flex flex-col p-6 space-y-8 bg-luxury-charcoal sticky top-0 h-screen">
        <Link href="/admin/dashboard" className="flex items-center gap-2 group mb-8">
          <span className="text-xl font-serif font-bold tracking-tighter text-white">
            ADMIN<span className="text-luxury-gold">LUXE</span>
          </span>
        </Link>

        <nav className="flex-1 space-y-1">
          {[
            { name: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
            { name: "Properties", icon: Building2, href: "/admin/properties" },
            { name: "Inquiries", icon: MessageSquare, href: "/admin/inquiries" },
            { name: "Settings", icon: Settings, href: "/admin/settings" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                pathname === item.href
                  ? "bg-luxury-gold text-white font-bold shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                  : "text-gray-400 hover:bg-luxury-slate hover:text-white"
              )}
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="pt-8 border-t border-luxury-slate">
           <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-colors">
              <LogOut size={20} />
              Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 space-y-10 overflow-y-auto">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">Dashboard Overview</h1>
            <p className="text-gray-400 mt-1">Welcome back, Admin. Here's what's happening today.</p>
          </div>
          <Link href="/admin/properties/new">
            <Button className="luxury-button rounded-xl px-6 flex items-center gap-2">
              <PlusCircle size={20} />
              Add Property
            </Button>
          </Link>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-luxury-graphite p-6 rounded-2xl border border-luxury-slate flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className={cn("p-3 rounded-xl bg-luxury-charcoal border border-luxury-slate", stat.color)}>
                  <stat.icon size={24} />
                </div>
                <span className="text-xs text-emerald-500 font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">
                  {stat.trend}
                </span>
              </div>
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Inquiries */}
          <div className="lg:col-span-2 bg-luxury-graphite rounded-3xl border border-luxury-slate overflow-hidden">
            <div className="p-6 border-b border-luxury-slate flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Recent Inquiries</h3>
              <Link href="/admin/inquiries" className="text-luxury-gold text-sm hover:underline flex items-center gap-1">
                View All <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="divide-y divide-luxury-slate/50">
              {recentInquiries.map((inquiry, i) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-luxury-slate/20 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center text-luxury-gold font-bold">
                      {inquiry.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-bold">{inquiry.name}</p>
                      <p className="text-gray-500 text-sm">{inquiry.property}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest",
                      inquiry.status === 'new' ? "bg-blue-500/10 text-blue-500" : "bg-emerald-500/10 text-emerald-500"
                    )}>
                      {inquiry.status}
                    </span>
                    <span className="text-gray-500 text-sm">{inquiry.date}</span>
                    <button className="text-gray-400 hover:text-luxury-gold transition-colors">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions / Tips */}
          <div className="space-y-6">
            <div className="bg-luxury-gold p-8 rounded-3xl text-white space-y-4">
              <h3 className="text-xl font-bold">Pro Tip</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Properties with more than 8 high-quality photos receive 4x more inquiries. Consider updating your top listings.
              </p>
              <Button className="bg-white text-luxury-gold hover:bg-gray-100 rounded-xl px-6 font-bold w-full">
                Optimize Listings
              </Button>
            </div>

            <div className="bg-luxury-graphite p-8 rounded-3xl border border-luxury-slate space-y-4">
              <h3 className="text-xl font-bold text-white">System Status</h3>
              <div className="space-y-4">
                {[
                  { label: "Database", status: "Operational", icon: CheckCircle2, color: "text-emerald-500" },
                  { label: "Storage", status: "Operational", icon: CheckCircle2, color: "text-emerald-500" },
                  { label: "Emails", status: "Operational", icon: CheckCircle2, color: "text-emerald-500" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <item.icon size={16} className={item.color} />
                      {item.label}
                    </div>
                    <span className="text-xs text-gray-500">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
