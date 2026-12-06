import crypto from 'crypto';
import { cookies } from 'next/headers';
const sign = (v) => crypto.createHmac('sha256', process.env.ADMIN_SECRET || '').update(v).digest('hex');
export async function startSession() {
  const exp = Date.now() + 7 * 864e5;
  (await cookies()).set('admin', `${exp}.${sign(String(exp))}`, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 7 * 86400,
  });
}
export async function endSession() { (await cookies()).delete('admin'); }
export async function isAdmin() {
  const v = (await cookies()).get('admin')?.value;
  if (!v || !process.env.ADMIN_SECRET) return false;
  const [exp, sig] = v.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}
export function checkPassword(p) {
  const a = Buffer.from(String(p || '')), b = Buffer.from(process.env.ADMIN_PASSWORD || '');
  return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
}
