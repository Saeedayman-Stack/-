"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2,
  Search,
  Filter,
  PlusCircle,
  Edit2,
  Trash2,
  Eye,
  MapPin,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Loader2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";

const PropertiesManagementPage = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    try {
      const response = await fetch("/api/properties");
      if (!response.ok) throw new Error("Failed to fetch properties");
      const data = await response.json();
      setProperties(data);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this property?")) return;

    try {
      const response = await fetch(`/api/properties/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setProperties(properties.filter(p => p.id !== id));
      }
    } catch (error) {
      console.error("Error deleting property:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-luxury-charcoal">
      <aside className="w-64 border-r border-luxury-slate flex flex-col p-6 space-y-8 bg-luxury-charcoal sticky top-0 h-screen">
        <Link href="/admin/dashboard" className="flex items-center gap-2 group mb-8">
          <span className="text-xl font-serif font-bold tracking-tighter text-white">
            ADMIN<span className="text-luxury-gold">LUXE</span>
          </span>
        </Link>
        <nav className="flex-1 space-y-1">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link href="/admin/properties" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-luxury-gold text-white font-bold">
            <Building2 size={20} /> Properties
          </Link>
          <Link href="/admin/inquiries" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <MessageSquare size={20} /> Inquiries
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <Settings size={20} /> Settings
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-10 space-y-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">Property Management</h1>
            <p className="text-gray-400 mt-1">Manage your luxury property portfolio.</p>
          </div>
          <Link href="/admin/properties/new">
            <Button className="luxury-button rounded-xl px-6 flex items-center gap-2">
              <PlusCircle size={20} />
              Add New Property
            </Button>
          </Link>
        </header>

        <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[300px] relative">
                <Input
                    placeholder="Search properties..."
                    className="pl-12 py-6 bg-luxury-graphite border-luxury-slate text-white rounded-xl focus:ring-luxury-gold"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            </div>
            <Button variant="secondary" className="rounded-xl flex items-center gap-2 border border-luxury-slate h-12">
                <Filter size={18} />
                Filters
            </Button>
        </div>

        <div className="bg-luxury-graphite rounded-3xl border border-luxury-slate overflow-hidden min-h-[400px] flex flex-col">
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-luxury-gold animate-spin" />
              </div>
            ) : properties.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500 gap-4">
                <Building2 size={48} className="opacity-20" />
                <p>No properties found. Start by adding one.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-luxury-slate/50">
                            <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Property</th>
                            <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Location</th>
                            <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Price</th>
                            <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Status</th>
                            <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Featured</th>
                            <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-luxury-slate/50">
                        {properties.map((property) => (
                            <tr key={property.id} className="hover:bg-luxury-slate/10 transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-4">
                                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-luxury-slate bg-luxury-charcoal">
                                            {property.cover_image_url ? (
                                              <Image src={property.cover_image_url} alt={property.title} fill className="object-cover" />
                                            ) : (
                                              <div className="w-full h-full flex items-center justify-center text-gray-700">
                                                <Building2 size={20} />
                                              </div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-white font-bold line-clamp-1">{property.title}</p>
                                            <p className="text-gray-500 text-xs uppercase tracking-wider">{property.property_type}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-1.5 text-gray-300 text-sm">
                                        <MapPin size={14} className="text-luxury-gold" />
                                        {property.city}
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-white font-medium">{formatPrice(property.price)}</span>
                                </td>
                                <td className="px-6 py-5">
                                    <Badge
                                        variant={property.status === 'available' ? 'gold' : property.status === 'reserved' ? 'outline' : 'secondary'}
                                        className="px-3 py-1 uppercase tracking-widest text-[10px]"
                                    >
                                        {property.status}
                                    </Badge>
                                </td>
                                <td className="px-6 py-5">
                                    <div className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${property.featured ? 'bg-luxury-gold' : 'bg-luxury-charcoal border border-luxury-slate'}`}>
                                        <div className={`absolute top-1 w-3 h-3 rounded-full transition-all ${property.featured ? 'right-1 bg-white' : 'left-1 bg-gray-600'}`} />
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link href={`/properties/${property.slug}`} target="_blank">
                                          <button className="w-9 h-9 rounded-lg bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-luxury-gold transition-colors">
                                              <Eye size={16} />
                                          </button>
                                        </Link>
                                        <Link href={`/admin/properties/${property.id}/edit`}>
                                          <button className="w-9 h-9 rounded-lg bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-blue-400 transition-colors">
                                              <Edit2 size={16} />
                                          </button>
                                        </Link>
                                        <button
                                          onClick={() => handleDelete(property.id)}
                                          className="w-9 h-9 rounded-lg bg-luxury-charcoal border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
              </div>
            )}

            {!loading && properties.length > 0 && (
              <div className="mt-auto px-6 py-5 border-t border-luxury-slate/50 flex items-center justify-between">
                  <p className="text-gray-500 text-sm">Showing {properties.length} properties</p>
                  <div className="flex gap-2">
                      <Button variant="secondary" size="sm" className="rounded-lg h-9 w-9 p-0 border border-luxury-slate">
                          <ChevronLeft size={18} />
                      </Button>
                      <Button variant="secondary" size="sm" className="rounded-lg h-9 w-9 p-0 border border-luxury-slate">
                          <ChevronRight size={18} />
                      </Button>
                  </div>
              </div>
            )}
        </div>
      </main>
    </div>
  );
};

export default PropertiesManagementPage;
