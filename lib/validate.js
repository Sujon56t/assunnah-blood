import { PHONE_RE, GROUPS, normalizePhone, tidy, hasLink } from '@/lib/util';

const dayDiff = (iso) => Math.round((new Date(iso) - new Date(new Date().toISOString().slice(0, 10))) / 86400000);
const validDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));

export function phoneError(phone) {
  return PHONE_RE.test(phone) ? null : 'Enter a valid Bangladeshi mobile number, like 01712345678.';
}
export function dbMessage(error, fallback) {
  if (error?.code === '23505') return 'This number is already registered.';
  if (error?.code === 'P0001') return error.message; // friendly message raised by our database rules
  return fallback;
}

export function parseRequest(fd) {
  const r = {
    patient_name: tidy(fd.get('patient_name'), 80), blood_group: fd.get('blood_group')?.toString(),
    hospital: tidy(fd.get('hospital'), 120), address: tidy(fd.get('address'), 150), needed_by: fd.get('needed_by')?.toString(),
    phone: normalizePhone(fd.get('phone')), note: tidy(fd.get('note'), 500) || null,
    emergency: fd.get('emergency') === 'on', hemoglobin: null,
  };
  if (r.patient_name.length < 2) return { error: 'Patient name must be at least 2 characters.' };
  if (r.hospital.length < 2) return { error: 'Hospital name must be at least 2 characters.' };
  if (r.address.length < 2) return { error: 'Address must be at least 2 characters.' };
  if (!GROUPS.includes(r.blood_group)) return { error: 'Choose a blood group.' };
  const hb = fd.get('hemoglobin')?.toString().trim();
  if (hb) {
    const n = Number(hb);
    if (!(n >= 3 && n <= 25)) return { error: 'Hemoglobin must be between 3 and 25 g/dL.' };
    r.hemoglobin = Math.round(n * 10) / 10;
  }
  if (!validDate(r.needed_by)) return { error: 'Choose the date blood is needed.' };
  const d = dayDiff(r.needed_by);
  if (d < -1) return { error: 'The needed-by date cannot be in the past.' };
  if (d > 180) return { error: 'The needed-by date must be within 6 months.' };
  const pe = phoneError(r.phone); if (pe) return { error: pe };
  if (hasLink(r.note) || hasLink(r.patient_name) || hasLink(r.hospital) || hasLink(r.address)) return { error: 'Links are not allowed in a request.' };
  return { r };
}

export function parseDonor(fd) {
  const d = {
    name: tidy(fd.get('name'), 80), blood_group: fd.get('blood_group')?.toString(),
    address: tidy(fd.get('address'), 150),
    phone: normalizePhone(fd.get('phone')), last_donated: fd.get('last_donated')?.toString() || null,
  };
  if (d.name.length < 2) return { error: 'Name must be at least 2 characters.' };
  if (!GROUPS.includes(d.blood_group)) return { error: 'Choose your blood group.' };
  if (d.address.length < 2) return { error: 'Address must be at least 2 characters.' };
  const pe = phoneError(d.phone); if (pe) return { error: pe };
  if (hasLink(d.name) || hasLink(d.address)) return { error: 'Links are not allowed.' };
  if (d.last_donated) {
    if (!validDate(d.last_donated)) return { error: 'Last donation date is not valid.' };
    if (dayDiff(d.last_donated) > 0) return { error: 'Last donation date cannot be in the future.' };
    if (d.last_donated < '2000-01-01') return { error: 'Last donation date is not valid.' };
  }
  return { d };
}

export function parseDonation(fd) {
  const name = tidy(fd.get('donor_name'), 80), phone = normalizePhone(fd.get('donor_phone'));
  if (name.length < 2) return { error: 'Name must be at least 2 characters.' };
  if (hasLink(name)) return { error: 'Links are not allowed.' };
  const pe = phoneError(phone); if (pe) return { error: pe };
  return { name, phone };
}
