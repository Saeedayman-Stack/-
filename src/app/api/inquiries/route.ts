import { NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/supabase-server';
import { sendInquiryNotification } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const adminClient = await createAdminClient();
    const data = await req.json();

    // 1. Basic validation
    if (!data.name || !data.email || !data.property_id) {
      return NextResponse.json({ error: 'Name, Email and Property are required' }, { status: 400 });
    }

    // 2. Fetch property title for email
    const { data: property, error: propertyError } = await adminClient
      .from('properties')
      .select('title')
      .eq('id', data.property_id)
      .single();

    if (propertyError) throw propertyError;

    // 3. Insert inquiry
    const { data: inquiry, error: inquiryError } = await adminClient
      .from('inquiries')
      .insert({
        property_id: data.property_id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: data.message,
        status: 'new',
      })
      .select()
      .single();

    if (inquiryError) throw inquiryError;

    // 4. Send email notification
    await sendInquiryNotification({
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message,
      propertyTitle: property.title,
    });

    return NextResponse.json(inquiry);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Security check
    if (!user || user.app_metadata.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminClient = await createAdminClient();
    const { data: inquiries, error } = await adminClient
      .from('inquiries')
      .select('*, properties(title)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json(inquiries);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
