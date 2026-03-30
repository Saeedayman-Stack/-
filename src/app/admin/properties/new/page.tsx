"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PropertyForm from "@/components/admin/PropertyForm";
import Link from "next/link";
import { uploadPropertyImage } from "@/lib/storage";

const NewPropertyPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    try {
      // 1. Upload images first
      const uploadedImages = await Promise.all(
        data.images.map(async (img: any) => {
          if (img.file) {
            const publicUrl = await uploadPropertyImage(img.file);
            return { ...img, url: publicUrl, file: undefined };
          }
          return img;
        })
      );

      // 2. Submit property with public URLs
      const propertyData = { ...data, images: uploadedImages };

      const response = await fetch("/api/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(propertyData),
      });

      if (!response.ok) {
        throw new Error("Failed to create property");
      }

      router.push("/admin/properties");
    } catch (error) {
      console.error("Error creating property:", error);
      alert("Error creating property. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-luxury-charcoal">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <header className="flex items-center gap-6 mb-12">
          <Link
            href="/admin/properties"
            className="w-12 h-12 rounded-full bg-luxury-graphite border border-luxury-slate flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">Create New Property</h1>
            <p className="text-gray-400 mt-1">Fill in the details below to list a new luxury property.</p>
          </div>
        </header>

        <PropertyForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default NewPropertyPage;
