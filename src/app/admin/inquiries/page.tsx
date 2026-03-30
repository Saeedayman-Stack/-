"use client";

import Link from "next/link";
import {
  Building2,
  MessageSquare,
  Settings,
  LogOut,
  ChevronRight,
  Filter,
  CheckCircle,
  Archive,
  MoreVertical,
  Mail,
  Phone,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const InquiriesPage = () => {
  const inquiries = [
    { id: "1", name: "Robert Fox", email: "robert@example.com", phone: "+1 (555) 000-1234", property: "Celestial Heights Penthouse", message: "I'm interested in viewing this property next Wednesday afternoon. Is that possible?", status: "new", date: "2 hours ago" },
    { id: "2", name: "Jane Cooper", email: "jane@example.com", phone: "+1 (555) 111-2222", property: "Azure Shoreline Villa", message: "Does the villa come with a private beach access or is it shared?", status: "contacted", date: "5 hours ago" },
    { id: "3", name: "Guy Hawkins", email: "guy@example.com", phone: "+1 (555) 333-4444", property: "The Gilded Glass Mansion", message: "Can you provide more details about the security system?", status: "new", date: "1 day ago" },
    { id: "4", name: "Eleanor Pena", email: "eleanor@example.com", phone: "+1 (555) 555-6666", property: "Celestial Heights Penthouse", message: "Is the price negotiable?", status: "archived", date: "3 days ago" },
  ];

  return (
    <div className="flex min-h-screen bg-luxury-charcoal">
      {/* Sidebar - should ideally be in a layout */}
      <aside className="w-64 border-r border-luxury-slate flex flex-col p-6 space-y-8 bg-luxury-charcoal sticky top-0 h-screen">
        <Link href="/admin/dashboard" className="flex items-center gap-2 group mb-8">
          <span className="text-xl font-serif font-bold tracking-tighter text-white">
            ADMIN<span className="text-luxury-gold">LUXE</span>
          </span>
        </Link>
        <nav className="flex-1 space-y-1">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <Building2 size={20} /> Dashboard
          </Link>
          <Link href="/admin/properties" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <Building2 size={20} /> Properties
          </Link>
          <Link href="/admin/inquiries" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-luxury-gold text-white font-bold">
            <MessageSquare size={20} /> Inquiries
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <Settings size={20} /> Settings
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-10 space-y-10 overflow-y-auto">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">Property Inquiries</h1>
            <p className="text-gray-400 mt-1">Manage and respond to interested clients.</p>
          </div>
          <div className="flex gap-4">
             <Button variant="secondary" className="rounded-xl flex items-center gap-2 border border-luxury-slate">
                <Filter size={18} />
                Filter
             </Button>
          </div>
        </header>

        <div className="bg-luxury-graphite rounded-3xl border border-luxury-slate overflow-hidden">
            <div className="grid grid-cols-1 divide-y divide-luxury-slate/50">
                {inquiries.map((inquiry) => (
                    <div key={inquiry.id} className="p-8 hover:bg-luxury-slate/10 transition-colors group">
                        <div className="flex flex-col lg:flex-row gap-8 lg:items-start justify-between">
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-luxury-gold flex items-center justify-center text-white font-bold text-xl">
                                        {inquiry.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-lg">{inquiry.name}</h3>
                                        <div className="flex flex-wrap items-center gap-4 mt-1">
                                            <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                                                <Mail size={14} className="text-luxury-gold" />
                                                {inquiry.email}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                                                <Phone size={14} className="text-luxury-gold" />
                                                {inquiry.phone}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                                                <Clock size={14} className="text-luxury-gold" />
                                                {inquiry.date}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-luxury-charcoal p-4 rounded-2xl border border-luxury-slate/50">
                                    <p className="text-gray-300 text-sm leading-relaxed">
                                        <span className="text-luxury-gold font-bold block mb-1 uppercase tracking-widest text-[10px]">Regarding: {inquiry.property}</span>
                                        "{inquiry.message}"
                                    </p>
                                </div>
                            </div>
                            <div className="flex lg:flex-col gap-4 items-center lg:items-end">
                                <Badge
                                    variant={inquiry.status === 'new' ? 'gold' : inquiry.status === 'contacted' ? 'outline' : 'secondary'}
                                    className="px-4 py-1.5 uppercase tracking-widest"
                                >
                                    {inquiry.status}
                                </Badge>
                                <div className="flex gap-2">
                                    <Button variant="secondary" size="sm" className="rounded-xl h-10 w-10 p-0 border border-luxury-slate hover:text-emerald-500">
                                        <CheckCircle size={18} />
                                    </Button>
                                    <Button variant="secondary" size="sm" className="rounded-xl h-10 w-10 p-0 border border-luxury-slate hover:text-luxury-gold">
                                        <Archive size={18} />
                                    </Button>
                                    <Button variant="secondary" size="sm" className="rounded-xl h-10 w-10 p-0 border border-luxury-slate">
                                        <MoreVertical size={18} />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
};

export default InquiriesPage;
