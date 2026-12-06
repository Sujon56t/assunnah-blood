export const GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
export const DISTRICTS = ['Dhaka','Chattogram','Rajshahi','Khulna','Barishal','Sylhet','Rangpur','Mymensingh','Gazipur','Narayanganj','Cumilla','Bogura','Jashore','Cox\'s Bazar'];
export const PHONE_RE = /^01[3-9]\d{8}$/;
export const label = (g) => g.replace('-', '−');
export function timeAgo(iso) {
  const m = Math.floor((Date.now() - new Date(iso)) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.floor(m / 60)} hr ago`;
  return `${Math.floor(m / 1440)} d ago`;
}
export function dayLabel(date) {
  const d = Math.ceil((new Date(date) - new Date().setHours(0,0,0,0)) / 86400000);
  return d <= 0 ? 'Needed today' : d === 1 ? 'Needed tomorrow' : `Needed in ${d} days`;
}
export const clean = (s) => (s || '').toString().replace(/[^\p{L}\p{N}\s.-]/gu, '').trim().slice(0, 50);
// Accepts 01XXXXXXXXX, +8801XXXXXXXXX, 8801XXXXXXXXX (spaces/dashes ignored) and returns 01XXXXXXXXX
export function normalizePhone(p) {
  let d = (p || '').toString().replace(/[\s\-().]/g, '');
  if (d.startsWith('+880')) d = '0' + d.slice(4);
  else if (d.startsWith('880')) d = '0' + d.slice(3);
  return d;
}
export const tidy = (s, max) => (s || '').toString().replace(/\s+/g, ' ').trim().slice(0, max);
export const hasLink = (s) => /(https?:\/\/|www\.|\.com\b|\.net\b|\.xyz\b)/i.test(s || '');
export const isoToday = () => new Date().toISOString().slice(0, 10);
