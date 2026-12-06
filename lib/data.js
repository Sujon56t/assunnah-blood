import { unstable_cache } from 'next/cache';
import { db } from '@/lib/supabase';

export const PER = 20;
const fail = (error) => { if (error) throw new Error(error.message); };

// Returns [data, errorMessage]. A database problem never crashes a page.
export async function safe(fn, ...args) {
  try { return [await fn(...args), null]; } catch (e) { return [null, e.message || 'Unknown error']; }
}

// Data is cached for 30 seconds and cleared instantly when someone posts (see lib/cache.js).
export const fetchRequests = unstable_cache(async (status, group, term) => {
  let q = db().from('requests')
    .select('id,patient_name,blood_group,hospital,address,needed_by,phone,note,status,emergency,hemoglobin,bags,created_at,donated_by_name')
    .eq('status', status === 'donated' ? 'donated' : 'open')
    .order('emergency', { ascending: false }).order('created_at', { ascending: false }).limit(30);
  if (status === 'emergency') q = q.eq('emergency', true);
  if (group) q = q.eq('blood_group', group);
  if (term) q = q.or(`patient_name.ilike.%${term}%,hospital.ilike.%${term}%,address.ilike.%${term}%`);
  const { data, error } = await q; fail(error);
  return data;
}, ['requests-list'], { revalidate: 30, tags: ['requests'] });

export const fetchDonors = unstable_cache(async (group, term, page) => {
  let q = db().from('donors').select('id,name,blood_group,address,district,area,last_donated,verified')
    .order('created_at', { ascending: false }).range((page - 1) * PER, page * PER);
  if (group) q = q.eq('blood_group', group);
  if (term) q = q.or(`name.ilike.%${term}%,address.ilike.%${term}%,area.ilike.%${term}%,district.ilike.%${term}%`);
  const { data, error } = await q; fail(error);
  return data;
}, ['donors-list'], { revalidate: 30, tags: ['donors'] });

export const fetchHome = unstable_cache(async () => {
  const s = db();
  const [u, g, d, o] = await Promise.all([
    s.from('requests').select('id,blood_group,hospital,needed_by,hemoglobin').eq('status', 'open').eq('emergency', true).order('created_at', { ascending: false }).limit(4),
    s.from('donor_counts').select('blood_group,n'),
    s.from('requests').select('id', { count: 'exact', head: true }).eq('status', 'donated'),
    s.from('requests').select('id', { count: 'exact', head: true }).eq('status', 'open'),
  ]);
  [u, g, d, o].forEach((r) => fail(r.error));
  return { urgent: u.data, groups: g.data, donated: d.count ?? 0, open: o.count ?? 0 };
}, ['home'], { revalidate: 30, tags: ['requests', 'donors'] });
