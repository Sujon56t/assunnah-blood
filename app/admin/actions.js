'use server';
import { bust } from '@/lib/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/supabase';
import { isAdmin, startSession, endSession, checkPassword } from '@/lib/auth';
import { parseRequest, dbMessage } from '@/lib/validate';

async function guard(id) {
  if (!(await isAdmin())) redirect('/admin/login');
  if (id !== undefined && !/^[0-9a-f-]{36}$/i.test(id)) throw new Error('Invalid id');
}
const refresh = bust;

export async function login(_, fd) {
  if (!checkPassword(fd.get('password'))) {
    await new Promise((r) => setTimeout(r, 1000)); // slow down guessing
    return { ok: false, message: 'Wrong password.' };
  }
  await startSession();
  redirect('/admin');
}
export async function logout() { await endSession(); redirect('/admin/login'); }
export async function setVerified(id, value) { await guard(id); await db().from('donors').update({ verified: value }).eq('id', id); refresh(); }
export async function deleteDonor(id) { await guard(id); await db().from('donors').delete().eq('id', id); refresh(); }
export async function setStatus(id, status) {
  await guard(id);
  const patch = status === 'open' ? { status, donated_by_name: null, donated_by_phone: null, donated_at: null } : { status };
  await db().from('requests').update(patch).eq('id', id); refresh();
}
export async function addRequest(_, fd) {
  await guard();
  const { r, error } = parseRequest(fd);
  if (error) return { ok: false, message: error };
  const { error: e } = await db().from('requests').insert(r);
  if (e) return { ok: false, message: dbMessage(e, 'Could not add the request.') };
  refresh();
  return { ok: true, message: 'Request added.' };
}
export async function deleteRequest(id) { await guard(id); await db().from('requests').delete().eq('id', id); refresh(); }
