'use server';
import { bust } from '@/lib/cache';
import { db } from '@/lib/supabase';
import { parseDonor, dbMessage } from '@/lib/validate';
export async function registerDonor(_, fd) {
  if (fd.get('website')) return { ok: true, message: 'Thank you.' };
  const { d, error } = parseDonor(fd);
  if (error) return { ok: false, message: error };
  const { error: e } = await db().from('donors').insert(d);
  if (e) return { ok: false, message: dbMessage(e, 'Could not register. Please try again.') };
  bust();
  return { ok: true, message: 'Thank you! You are now in the donor list. Our team may call you to verify your number.' };
}
export async function revealPhone(id) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data } = await db().from('donors').select('phone').eq('id', id).single();
  return data?.phone ?? null;
}
