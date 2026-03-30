import { NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/supabase-server';
import { nanoid } from 'nanoid';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Security: Check if user is admin
    if (!user || user.app_metadata.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminClient = await createAdminClient();
    const data = await req.json();

    // 1. Basic validation
    if (!data.title || !data.price) {
      return NextResponse.json({ error: 'Title and Price are required' }, { status: 400 });
    }

    // 2. Create slug
    const slug = `${data.title.toLowerCase().replace(/ /g, '-')}-${nanoid(6)}`;

    // 3. Insert property
    const { data: property, error: propertyError } = await adminClient
      .from('properties')
      .insert({
        title: data.title,
        slug: slug,
        description: data.description,
        price: parseFloat(data.price),
        listing_type: data.listing_type,
        property_type: data.property_type,
        status: data.status,
        city: data.city,
        district: data.district,
        address: data.address,
        size_sqm: parseFloat(data.size_sqm),
        bedrooms: parseInt(data.bedrooms),
        bathrooms: parseInt(data.bathrooms),
        parking_spaces: parseInt(data.parking_spaces),
        floor_number: parseInt(data.floor_number),
        year_built: parseInt(data.year_built),
        featured: data.featured,
        latitude: parseFloat(data.latitude) || null,
        longitude: parseFloat(data.longitude) || null,
      })
      .select()
      .single();

    if (propertyError) throw propertyError;

    // 4. Insert features
    if (data.features && data.features.length > 0) {
      const featureInserts = data.features.map((f: string) => ({
        property_id: property.id,
        feature_name: f,
      }));
      const { error: featuresError } = await adminClient.from('property_features').insert(featureInserts);
      if (featuresError) console.error('Features error:', featuresError);
    }

    // 5. Insert images
    if (data.images && data.images.length > 0) {
      const imageInserts = data.images.map((img: any, index: number) => ({
        property_id: property.id,
        image_url: img.url,
        sort_order: index,
        is_cover: img.isCover,
      }));
      const { error: imagesError } = await adminClient.from('property_images').insert(imageInserts);
      if (imagesError) console.error('Images error:', imagesError);

      // Update cover image URL on property table for easier fetching
      const coverImg = data.images.find((img: any) => img.isCover) || data.images[0];
      if (coverImg) {
        await adminClient.from('properties').update({ cover_image_url: coverImg.url }).eq('id', property.id);
      }
    }

    return NextResponse.json(property);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const supabase = await createClient();
    const { data: properties, error } = await supabase
      .from('properties')
      .select('*, property_images(*)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json(properties);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
