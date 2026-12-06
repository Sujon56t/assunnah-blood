import Link from 'next/link';
import { redirect } from 'next/navigation';
import { db } from '@/lib/supabase';
import { isAdmin } from '@/lib/auth';
import { label, timeAgo, dayLabel, clean } from '@/lib/util';
import ConfirmButton from '@/components/ConfirmButton';
import RequestForm from '@/components/RequestForm';
import ErrorNote from '@/components/ErrorNote';
import { setVerified, deleteDonor, setStatus, deleteRequest, addRequest, logout } from './actions';
export const metadata = { title: 'Admin — Assunnah Blood Foundation', robots: { index: false } };
const TABS = [['pending', 'Not verified'], ['donors', 'Verified donors'], ['open', 'Open requests'], ['donated', 'Already donated']];

export default async function Admin({ searchParams }) {
  if (!(await isAdmin())) redirect('/admin/login');
  const { tab: rawTab, q: term } = await searchParams;
  const tab = TABS.some(([k]) => k === rawTab) ? rawTab : 'pending';
  const isDonors = tab === 'pending' || tab === 'donors';
  const t = clean(term);
  let counts = {}, rows = [], error = null;
  try {
    const s = db();
    const cnt = (table, col, val) => s.from(table).select('id', { count: 'exact', head: true }).eq(col, val);
    const [cp, cd, co, cf] = await Promise.all([cnt('donors', 'verified', false), cnt('donors', 'verified', true), cnt('requests', 'status', 'open'), cnt('requests', 'status', 'donated')]);
    counts = { pending: cp.count, donors: cd.count, open: co.count, donated: cf.count };
    let q = isDonors ? s.from('donors').select('*').eq('verified', tab === 'donors') : s.from('requests').select('*').eq('status', tab);
    if (t) q = q.or(isDonors
      ? `name.ilike.%${t}%,phone.ilike.%${t}%,address.ilike.%${t}%,area.ilike.%${t}%,district.ilike.%${t}%`
      : `patient_name.ilike.%${t}%,phone.ilike.%${t}%,hospital.ilike.%${t}%,address.ilike.%${t}%`);
    const res = await q.order('created_at', { ascending: false }).limit(100);
    if (res.error) throw new Error(res.error.message);
    rows = res.data ?? [];
  } catch (e) { error = e.message; }

  return (
    <div className="w sec" style={{ paddingTop: 28 }}>
      <div className="head" style={{ marginBottom: 16 }}><h1 className="ptitle" style={{ flex: 1 }}>Admin panel</h1>
        <form action={logout}><button className="btn">Log out</button></form></div>
      <div className="row" style={{ marginBottom: 16 }}>
        {TABS.map(([k, l]) => <Link key={k} href={`/admin?tab=${k}`} className={`ch ${tab === k ? 'on' : ''}`}>{l} ({counts[k] ?? 0})</Link>)}</div>
      <details className="card" style={{ marginBottom: 16 }}>
        <summary style={{ cursor: 'pointer', fontWeight: 700, minHeight: 28 }}>+ Add a blood request</summary>
        <div style={{ marginTop: 12, maxWidth: 520 }}><RequestForm action={addRequest} idp="a-" submit="Add request" /></div>
      </details>
      <form method="get" role="search" className="searchbar">
        <input type="hidden" name="tab" value={tab} />
        <input name="q" className="in" defaultValue={term || ''} aria-label="Search" placeholder={isDonors ? 'Search name, phone or address' : 'Search patient, phone, hospital or address'} />
        <button className="btn f">Search</button>
        {t && <Link className="btn" href={`/admin?tab=${tab}`}>Clear</Link>}
      </form>
      {tab === 'pending' && <p className="m" style={{ marginBottom: 12 }}>New donors appear on the website straight away. Call each person, then press Verify to give them a Verified badge. Delete fake entries.</p>}
      {error && <ErrorNote msg={error} />}
      <div className="feed">
        {rows.map((r) => isDonors ? (
          <article key={r.id} className="card head">
            <span className="bg">{label(r.blood_group)}</span>
            <div><strong>{r.name}</strong>
              <p className="m small">{r.address || [r.area, r.district].filter(Boolean).join(', ')} · <a href={`tel:${r.phone}`}><u>{r.phone}</u></a>{r.last_donated && ` · Last donated ${r.last_donated}`} · Registered {timeAgo(r.created_at)}</p></div>
            <div className="row">
              <form action={setVerified.bind(null, r.id, !r.verified)}><button className={r.verified ? 'btn' : 'btn f'}>{r.verified ? 'Unverify' : 'Verify'}</button></form>
              <form action={deleteDonor.bind(null, r.id)}><ConfirmButton message={`Delete donor ${r.name}?`}>Delete</ConfirmButton></form></div>
          </article>
        ) : (
          <article key={r.id} className="card head">
            <span className="bg">{label(r.blood_group)}</span>
            <div><strong>{r.patient_name}</strong> {r.emergency && <span className="ch emg">Emergency</span>} <span className="m small">· {r.hospital}{r.address ? `, ${r.address}` : ''}{r.hemoglobin ? ` · Hb ${r.hemoglobin}` : ''}</span>
              <p className="m small">{dayLabel(r.needed_by)} · <a href={`tel:${r.phone}`}><u>{r.phone}</u></a> · Posted {timeAgo(r.created_at)}</p>
              {r.note && <p className="small">{r.note}</p>}
              {r.donated_by_name && <p className="small"><strong>Donated by {r.donated_by_name}</strong> · <a href={`tel:${r.donated_by_phone}`}><u>{r.donated_by_phone}</u></a></p>}</div>
            <div className="row">
              <form action={setStatus.bind(null, r.id, r.status === 'open' ? 'donated' : 'open')}><button className={r.status === 'open' ? 'btn f' : 'btn'}>{r.status === 'open' ? 'Mark as donated' : 'Reopen'}</button></form>
              <form action={deleteRequest.bind(null, r.id)}><ConfirmButton message="Delete this request?">Delete</ConfirmButton></form></div>
          </article>))}
        {!error && !rows.length && <p className="card m">Nothing here.</p>}
      </div>
    </div>);
}
