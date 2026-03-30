"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2,
  LayoutDashboard,
  MessageSquare,
  Settings as SettingsIcon,
  Save,
  Loader2,
  Globe,
  Mail,
  Palette,
  Smartphone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SettingsPage = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    site_name: "",
    logo_url: "",
    primary_color: "#D4AF37",
    secondary_color: "#121212",
    whatsapp_number: "",
    contact_email: "s3edayman012@gmail.com",
    hero_title: "",
    hero_subtitle: "",
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch("/api/settings");
        if (response.ok) {
          const data = await response.json();
          if (data.id) {
            setSettings(data);
          }
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!response.ok) throw new Error("Failed to save settings");
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Error saving settings.");
    } finally {
      setSaving(false);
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
          <Link href="/admin/properties" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <Building2 size={20} /> Properties
          </Link>
          <Link href="/admin/inquiries" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-luxury-slate hover:text-white">
            <MessageSquare size={20} /> Inquiries
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-luxury-gold text-white font-bold">
            <SettingsIcon size={20} /> Settings
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-10 space-y-10 overflow-y-auto max-w-4xl">
        <header>
          <h1 className="text-3xl font-serif font-bold text-white">Site Settings</h1>
          <p className="text-gray-400 mt-1">Configure your platform's global branding and contact information.</p>
        </header>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-luxury-gold animate-spin" />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 pb-20">
            {/* Branding */}
            <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Globe className="text-luxury-gold" size={20} />
                General Branding
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Site Name</label>
                  <Input
                    name="site_name"
                    value={settings.site_name}
                    onChange={handleChange}
                    className="bg-luxury-charcoal border-luxury-slate"
                    placeholder="Luxe Estate"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Logo URL</label>
                  <Input
                    name="logo_url"
                    value={settings.logo_url}
                    onChange={handleChange}
                    className="bg-luxury-charcoal border-luxury-slate"
                    placeholder="https://..."
                  />
                </div>
              </div>
            </section>

            {/* Colors */}
            <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Palette className="text-luxury-gold" size={20} />
                Visual Identity
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Primary Color (Hex)</label>
                  <div className="flex gap-4">
                    <Input
                      name="primary_color"
                      value={settings.primary_color}
                      onChange={handleChange}
                      className="bg-luxury-charcoal border-luxury-slate flex-1"
                    />
                    <div className="w-12 h-12 rounded-lg border border-luxury-slate" style={{ backgroundColor: settings.primary_color }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Secondary Color (Hex)</label>
                  <div className="flex gap-4">
                    <Input
                      name="secondary_color"
                      value={settings.secondary_color}
                      onChange={handleChange}
                      className="bg-luxury-charcoal border-luxury-slate flex-1"
                    />
                    <div className="w-12 h-12 rounded-lg border border-luxury-slate" style={{ backgroundColor: settings.secondary_color }} />
                  </div>
                </div>
              </div>
            </section>

            {/* Contact */}
            <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Mail className="text-luxury-gold" size={20} />
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Notification Email</label>
                  <Input
                    name="contact_email"
                    type="email"
                    value={settings.contact_email}
                    onChange={handleChange}
                    className="bg-luxury-charcoal border-luxury-slate"
                    placeholder="admin@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">WhatsApp Number</label>
                  <Input
                    name="whatsapp_number"
                    value={settings.whatsapp_number}
                    onChange={handleChange}
                    className="bg-luxury-charcoal border-luxury-slate"
                    placeholder="+1234567890"
                  />
                </div>
              </div>
            </section>

            {/* Hero */}
            <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Smartphone className="text-luxury-gold" size={20} />
                Homepage Hero
              </h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Hero Title</label>
                  <Input
                    name="hero_title"
                    value={settings.hero_title}
                    onChange={handleChange}
                    className="bg-luxury-charcoal border-luxury-slate"
                    placeholder="The Pinnacle of Luxury Living"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Hero Subtitle</label>
                  <textarea
                    name="hero_subtitle"
                    value={settings.hero_subtitle}
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-luxury-charcoal border border-luxury-slate rounded-xl p-4 text-white outline-none focus:ring-1 focus:ring-luxury-gold"
                    placeholder="Discover an exclusive collection of high-end properties..."
                  />
                </div>
              </div>
            </section>

            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={saving}
                className="luxury-button px-10 h-14 rounded-2xl flex items-center gap-2 font-bold"
              >
                {saving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                Save Settings
              </Button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default SettingsPage;
