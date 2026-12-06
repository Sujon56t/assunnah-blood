import { createClient } from '@supabase/supabase-js';
let client;
// Server-only. One shared client keeps every request fast. Never import this in a 'use client' file.
export function db() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || key.startsWith('PASTE_')) {
    throw new Error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local, then restart the server.');
  }
  return (client ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }));
}
