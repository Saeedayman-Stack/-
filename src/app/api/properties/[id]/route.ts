import { NextRequest, NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/supabase-server';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient();
    const { id } = await params;

    const { data: property, error } = await supabase
      .from('properties')
      .select('*, property_images(*), property_features(*)')
      .eq('id', id)
      .single();

    if (error) throw error;
    return NextResponse.json(property);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Security check
    if (!user || user.app_metadata.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminClient = await createAdminClient();
    const data = await req.json();
    const { id } = await params;

    // 1. Update property
    const { data: property, error: propertyError } = await adminClient
      .from('properties')
      .update({
        title: data.title,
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
      .eq('id', id)
      .select()
      .single();

    if (propertyError) throw propertyError;

    // 2. Update features (Replace existing features)
    await adminClient.from('property_features').delete().eq('property_id', id);
    if (data.features && data.features.length > 0) {
      const featureInserts = data.features.map((f: string) => ({
        property_id: id,
        feature_name: f,
      }));
      await adminClient.from('property_features').insert(featureInserts);
    }

    // 3. Update images (Replace existing image records)
    await adminClient.from('property_images').delete().eq('property_id', id);
    if (data.images && data.images.length > 0) {
      const imageInserts = data.images.map((img: any, index: number) => ({
        property_id: id,
        image_url: img.url,
        sort_order: index,
        is_cover: img.isCover,
      }));
      await adminClient.from('property_images').insert(imageInserts);

      // Update cover image URL on property table
      const coverImg = data.images.find((img: any) => img.isCover) || data.images[0];
      if (coverImg) {
        await adminClient.from('properties').update({ cover_image_url: coverImg.url }).eq('id', id);
      }
    }

    return NextResponse.json(property);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Security check
    if (!user || user.app_metadata.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminClient = await createAdminClient();
    const { id } = await params;

    const { error } = await adminClient.from('properties').delete().eq('id', id);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
