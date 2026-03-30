"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import PropertyForm from "@/components/admin/PropertyForm";
import Link from "next/link";
import { uploadPropertyImage } from "@/lib/storage";

const EditPropertyPage = () => {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [initialData, setInitialData] = useState<any>(null);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(`/api/properties/${id}`);
        if (!response.ok) throw new Error("Failed to fetch property");
        const data = await response.json();

        // Transform data for the form
        setInitialData({
          ...data,
          images: data.property_images?.map((img: any) => ({
            id: img.id,
            url: img.image_url,
            isCover: img.is_cover,
          })) || [],
          features: data.property_features?.map((f: any) => f.feature_name) || [],
        });
      } catch (error) {
        console.error("Error fetching property:", error);
      } finally {
        setFetching(false);
      }
    };

    if (id) fetchProperty();
  }, [id]);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    try {
      // 1. Upload new images first
      const uploadedImages = await Promise.all(
        data.images.map(async (img: any) => {
          if (img.file) {
            const publicUrl = await uploadPropertyImage(img.file);
            return { ...img, url: publicUrl, file: undefined };
          }
          return img;
        })
      );

      // 2. Submit property with updated images (combination of existing URLs and new public URLs)
      const propertyData = { ...data, images: uploadedImages };

      const response = await fetch(`/api/properties/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(propertyData),
      });

      if (!response.ok) {
        throw new Error("Failed to update property");
      }

      router.push("/admin/properties");
    } catch (error) {
      console.error("Error updating property:", error);
      alert("Error updating property. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-luxury-charcoal flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-luxury-gold animate-spin" />
      </div>
    );
  }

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
            <h1 className="text-3xl font-serif font-bold text-white">Edit Property</h1>
            <p className="text-gray-400 mt-1">Update the details of your luxury property listing.</p>
          </div>
        </header>

        {initialData && (
          <PropertyForm initialData={initialData} onSubmit={handleSubmit} loading={loading} />
        )}
      </div>
    </div>
  );
};

export default EditPropertyPage;
