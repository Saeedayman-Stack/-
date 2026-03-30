"use client";

import React, { useState } from "react";
import {
  X,
  Plus,
  Image as ImageIcon,
  Upload,
  Trash2,
  CheckCircle2,
  Star,
  GripVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { motion, Reorder } from "framer-motion";

interface PropertyImage {
  id: string;
  url: string;
  isCover: boolean;
  file?: File;
}

interface PropertyFormProps {
  initialData?: any;
  onSubmit: (data: any) => Promise<void>;
  loading?: boolean;
}

const PropertyForm = ({ initialData, onSubmit, loading }: PropertyFormProps) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    price: initialData?.price || "",
    listing_type: initialData?.listing_type || "sale",
    property_type: initialData?.property_type || "apartment",
    status: initialData?.status || "available",
    city: initialData?.city || "",
    district: initialData?.district || "",
    address: initialData?.address || "",
    size_sqm: initialData?.size_sqm || "",
    bedrooms: initialData?.bedrooms || "",
    bathrooms: initialData?.bathrooms || "",
    parking_spaces: initialData?.parking_spaces || "",
    floor_number: initialData?.floor_number || "",
    year_built: initialData?.year_built || "",
    featured: initialData?.featured || false,
    latitude: initialData?.latitude || "",
    longitude: initialData?.longitude || "",
  });

  const [features, setFeatures] = useState<string[]>(initialData?.features || []);
  const [newFeature, setNewFeature] = useState("");
  const [images, setImages] = useState<PropertyImage[]>(initialData?.images || []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleAddFeature = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && newFeature.trim()) {
      e.preventDefault();
      if (!features.includes(newFeature.trim())) {
        setFeatures([...features, newFeature.trim()]);
      }
      setNewFeature("");
    }
  };

  const removeFeature = (feature: string) => {
    setFeatures(features.filter((f) => f !== feature));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: PropertyImage[] = Array.from(files).map((file) => ({
        id: Math.random().toString(36).substring(7),
        url: URL.createObjectURL(file),
        isCover: images.length === 0,
        file,
      }));
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const setCoverImage = (id: string) => {
    setImages(images.map((img) => ({ ...img, isCover: img.id === id })));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, we would upload files here and replace blob URLs with public URLs
    // For this version, we will handle the upload inside the page/server-action to keep the component focused on UI
    await onSubmit({ ...formData, features, images });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12 pb-24">
      {/* Basic Info */}
      <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
        <h2 className="text-xl font-serif font-bold text-white border-b border-luxury-slate pb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-luxury-gold flex items-center justify-center text-white text-sm">1</span>
          Basic Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Property Title</label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Celestial Heights Penthouse"
              className="bg-luxury-charcoal border-luxury-slate text-white h-12"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Price (USD)</label>
            <Input
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g. 12500000"
              className="bg-luxury-charcoal border-luxury-slate text-white h-12"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Listing Type</label>
            <select
              name="listing_type"
              value={formData.listing_type}
              onChange={handleChange}
              className="w-full bg-luxury-charcoal border border-luxury-slate text-white h-12 rounded-lg px-4 outline-none focus:ring-1 focus:ring-luxury-gold"
            >
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Property Type</label>
            <select
              name="property_type"
              value={formData.property_type}
              onChange={handleChange}
              className="w-full bg-luxury-charcoal border border-luxury-slate text-white h-12 rounded-lg px-4 outline-none focus:ring-1 focus:ring-luxury-gold"
            >
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="office">Office</option>
              <option value="land">Land</option>
              <option value="shop">Shop</option>
            </select>
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-medium text-gray-400">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              placeholder="Detailed description of the property..."
              className="w-full bg-luxury-charcoal border border-luxury-slate text-white p-4 rounded-xl outline-none focus:ring-1 focus:ring-luxury-gold resize-none"
              required
            />
          </div>
        </div>
      </section>

      {/* Media Upload */}
      <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
        <h2 className="text-xl font-serif font-bold text-white border-b border-luxury-slate pb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-luxury-gold flex items-center justify-center text-white text-sm">2</span>
          Property Media
        </h2>

        <div
          className="border-2 border-dashed border-luxury-slate rounded-2xl p-12 flex flex-col items-center justify-center gap-4 bg-luxury-charcoal/50 group hover:border-luxury-gold transition-colors cursor-pointer relative"
          onClick={() => document.getElementById('image-upload')?.click()}
        >
          <div className="w-16 h-16 rounded-full bg-luxury-slate flex items-center justify-center text-gray-400 group-hover:bg-luxury-gold group-hover:text-white transition-all">
            <Upload size={28} />
          </div>
          <div className="text-center">
            <p className="text-white font-bold">Click to upload or drag and drop</p>
            <p className="text-gray-500 text-sm mt-1">High-quality JPG, PNG up to 10MB</p>
          </div>
          <input
            id="image-upload"
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>

        {images.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm font-medium text-gray-400">Gallery ({images.length} images) - Drag to reorder</p>
            <Reorder.Group axis="y" values={images} onReorder={setImages} className="space-y-3">
              {images.map((image) => (
                <Reorder.Item
                  key={image.id}
                  value={image}
                  className="flex items-center gap-4 bg-luxury-charcoal border border-luxury-slate p-3 rounded-xl group"
                >
                  <div className="cursor-grab active:cursor-grabbing text-gray-600 hover:text-gray-400">
                    <GripVertical size={20} />
                  </div>
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-luxury-slate flex-shrink-0">
                    <Image src={image.url} alt="Preview" fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {image.isCover && (
                        <Badge variant="gold" className="text-[10px] uppercase tracking-widest px-2 py-0.5">
                          Cover Image
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!image.isCover && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-luxury-gold h-9 px-3"
                        onClick={() => setCoverImage(image.id)}
                      >
                        <Star size={16} className="mr-2" /> Set as Cover
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-red-500 h-9 w-9 p-0"
                      onClick={() => removeImage(image.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
        )}
      </section>

      {/* Specifications */}
      <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
        <h2 className="text-xl font-serif font-bold text-white border-b border-luxury-slate pb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-luxury-gold flex items-center justify-center text-white text-sm">3</span>
          Specifications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Bedrooms</label>
            <Input name="bedrooms" type="number" value={formData.bedrooms} onChange={handleChange} className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Bathrooms</label>
            <Input name="bathrooms" type="number" value={formData.bathrooms} onChange={handleChange} className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Size (sqm)</label>
            <Input name="size_sqm" type="number" value={formData.size_sqm} onChange={handleChange} className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Parking Spaces</label>
            <Input name="parking_spaces" type="number" value={formData.parking_spaces} onChange={handleChange} className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Floor Number</label>
            <Input name="floor_number" type="number" value={formData.floor_number} onChange={handleChange} className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Year Built</label>
            <Input name="year_built" type="number" value={formData.year_built} onChange={handleChange} className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="flex items-center gap-4 pt-8">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-12 h-6 rounded-full relative transition-colors ${formData.featured ? 'bg-luxury-gold' : 'bg-luxury-charcoal border border-luxury-slate'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full transition-all ${formData.featured ? 'right-1 bg-white' : 'left-1 bg-gray-600'}`} />
              </div>
              <span className="text-white font-medium">Featured</span>
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <label className="text-sm font-medium text-gray-400">Features & Amenities</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {features.map((feature) => (
              <Badge key={feature} variant="secondary" className="bg-luxury-charcoal border-luxury-slate py-1.5 px-3 flex items-center gap-2 group">
                {feature}
                <X
                  size={14}
                  className="cursor-pointer text-gray-500 hover:text-red-500"
                  onClick={() => removeFeature(feature)}
                />
              </Badge>
            ))}
          </div>
          <div className="relative">
            <Input
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              onKeyDown={handleAddFeature}
              placeholder="Type a feature and press Enter (e.g. Swimming Pool, Smart Home, Sea View)"
              className="bg-luxury-charcoal border-luxury-slate text-white h-12 pr-12"
            />
            <Plus className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-luxury-graphite rounded-3xl border border-luxury-slate p-8 space-y-6">
        <h2 className="text-xl font-serif font-bold text-white border-b border-luxury-slate pb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-luxury-gold flex items-center justify-center text-white text-sm">4</span>
          Location Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">City</label>
            <Input name="city" value={formData.city} onChange={handleChange} placeholder="e.g. London" className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">District</label>
            <Input name="district" value={formData.district} onChange={handleChange} placeholder="e.g. Kensington" className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-medium text-gray-400">Exact Address</label>
            <Input name="address" value={formData.address} onChange={handleChange} placeholder="Full address details..." className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Latitude (Optional)</label>
            <Input name="latitude" value={formData.latitude} onChange={handleChange} placeholder="e.g. 51.5074" className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Longitude (Optional)</label>
            <Input name="longitude" value={formData.longitude} onChange={handleChange} placeholder="e.g. -0.1278" className="bg-luxury-charcoal border-luxury-slate text-white" />
          </div>
        </div>
      </section>

      <div className="fixed bottom-10 right-10 flex items-center gap-4 z-40">
        <Button
          type="button"
          variant="outline"
          className="bg-luxury-charcoal border-luxury-slate text-white px-8 h-14 rounded-2xl hover:bg-luxury-slate transition-all"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="luxury-button px-10 h-14 rounded-2xl flex items-center gap-2 shadow-2xl shadow-luxury-gold/20"
          disabled={loading}
        >
          {loading ? "Saving..." : (
            <>
              <CheckCircle2 size={20} />
              {initialData ? "Update Property" : "Publish Property"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default PropertyForm;
