import { NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/supabase-server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: settings, error } = await supabase
      .from('site_settings')
      .select('*')
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "no rows returned"

    return NextResponse.json(settings || {});
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Security check
    if (!user || user.app_metadata.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminClient = await createAdminClient();
    const data = await req.json();

    // Check if settings exist
    const { data: existing } = await adminClient.from('site_settings').select('id').single();

    let result;
    if (existing) {
      const { data: updated, error } = await adminClient
        .from('site_settings')
        .update({
          site_name: data.site_name,
          logo_url: data.logo_url,
          primary_color: data.primary_color,
          secondary_color: data.secondary_color,
          whatsapp_number: data.whatsapp_number,
          contact_email: data.contact_email,
          hero_title: data.hero_title,
          hero_subtitle: data.hero_subtitle,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select()
        .single();
      if (error) throw error;
      result = updated;
    } else {
      const { data: inserted, error } = await adminClient
        .from('site_settings')
        .insert({
          site_name: data.site_name,
          logo_url: data.logo_url,
          primary_color: data.primary_color,
          secondary_color: data.secondary_color,
          whatsapp_number: data.whatsapp_number,
          contact_email: data.contact_email,
          hero_title: data.hero_title,
          hero_subtitle: data.hero_subtitle,
        })
        .select()
        .single();
      if (error) throw error;
      result = inserted;
    }

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
