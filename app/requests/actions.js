'use server';
import { bust } from '@/lib/cache';
import { db } from '@/lib/supabase';
import { parseRequest, parseDonation, dbMessage } from '@/lib/validate';

export async function postRequest(_, fd) {
  if (fd.get('website')) return { ok: true, message: 'Request posted.' }; // bot trap
  const { r, error } = parseRequest(fd);
  if (error) return { ok: false, message: error };
  const { error: e } = await db().from('requests').insert(r);
  if (e) return { ok: false, message: dbMessage(e, 'Could not post the request. Please try again.') };
  bust();
  return { ok: true, message: 'Request posted. Donors can now see it.' };
}

// Bound with the request id: markDonated.bind(null, id)
export async function markDonated(id, _, fd) {
  if (fd.get('website')) return { ok: true, message: 'Saved.' };
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { ok: false, message: 'Invalid request.' };
  const { name, phone, error } = parseDonation(fd);
  if (error) return { ok: false, message: error };
  const { data, error: e } = await db().from('requests')
    .update({ status: 'donated', donated_by_name: name, donated_by_phone: phone, donated_at: new Date().toISOString() })
    .eq('id', id).eq('status', 'open').select('id');
  if (e) return { ok: false, message: dbMessage(e, 'Could not save. Please try again.') };
  if (!data?.length) return { ok: false, message: 'This request was already marked as donated.' };
  bust();
  return { ok: true, message: 'Thank you! The request is now marked as donated.' };
}
