import { createBrowserClient } from './supabase';

export const uploadPropertyImage = async (file: File) => {
  const supabase = createBrowserClient();

  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
  const filePath = `properties/${fileName}`;

  const { data, error } = await supabase.storage
    .from('property-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    throw error;
  }

  const { data: { publicUrl } } = supabase.storage
    .from('property-images')
    .getPublicUrl(data.path);

  return publicUrl;
};
