import { createAdminClient } from './supabase-server';

export async function getSiteSettings() {
  try {
    // If we are in a placeholder environment, don't even try to fetch
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
      return null;
    }

    const supabase = await createAdminClient();
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw error;
    }
    return data;
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return null;
  }
}
