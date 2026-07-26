import { createBrowserClient } from '@supabase/ssr';
import { mockSupabase } from './mock-client';

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || url.includes('placeholder') || !key || key.includes('placeholder')) {
    return mockSupabase as any;
  }

  return createBrowserClient(url, key);
}
