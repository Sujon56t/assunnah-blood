import Link from 'next/link';
import { GROUPS, label, timeAgo, dayLabel, clean } from '@/lib/util';
import { fetchRequests, safe } from '@/lib/data';
import Promo from '@/components/Promo';
import DonatedButton from '@/components/DonatedButton';
import RequestForm from '@/components/RequestForm';
import ErrorNote from '@/components/ErrorNote';
import { OpenModal } from '@/components/Modals';
export const metadata = { title: 'Blood requests — Assunnah Blood Foundation' };
const TABS = [['open', 'All open'], ['emergency', 'Emergency'], ['donated', 'Already donated']];
export default async function Requests({ searchParams }) {
  const { group, q: term, status } = await searchParams;
  const st = TABS.some(([k]) => k === status) ? status : 'open';
  const g = GROUPS.includes(group) ? group : '';
  const [rows, error] = await safe(fetchRequests, st, g, clean(term));
  const list = rows ?? [];
  const href = (k) => `/requests${k === 'open' ? '' : `?status=${k}`}`;
  return (
    <div className="w sec" style={{ paddingTop: 28 }}>
      <form className="card filterbar" method="get" role="search">
        <input type="hidden" name="status" value={st} />
        <div><label htmlFor="g">Blood group</label><select id="g" name="group" className="in" defaultValue={g}><option value="">All groups</option>{GROUPS.map((x) => <option key={x} value={x}>{label(x)}</option>)}</select></div>
        <div><label htmlFor="s">Search</label><input id="s" name="q" className="in" defaultValue={term || ''} placeholder="Patient, hospital or address" /></div>
        <button className="btn f">Apply filters</button>
      </form>
      <div className="req-grid">
        <section className="feed a-feed">
          <div className="head"><h1 className="ptitle" style={{ flex: 1 }}>Blood requests</h1>
            <OpenModal kind="request" href="/requests#post" className="btn f only-mobile">Request blood</OpenModal></div>
          <div className="row">{TABS.map(([k, l]) => <Link key={k} className={`ch ${st === k ? 'on' : ''}`} href={href(k)}>{l}</Link>)}</div>
          {error && <ErrorNote msg={error} />}
          {list.map((r) => (
            <article key={r.id} className={`card post ${r.emergency && r.status === 'open' ? 'emergency' : ''}`}>
              <div className="head"><span className="bg soft">{r.patient_name[0]}</span>
                <div><strong>{r.patient_name}</strong><p className="m small">{timeAgo(r.created_at)}</p></div>
                <span className="bg">{label(r.blood_group)}</span></div>
              {r.note && <p>{r.note}</p>}
              <div className="row">
                {r.emergency && r.status === 'open' && <span className="ch emg">Emergency</span>}
                <span className="ch">{r.hospital}</span>
                {r.address && <span className="ch">{r.address}</span>}
                {r.hemoglobin && <span className="ch">Hb {r.hemoglobin} g/dL</span>}
                {r.bags > 1 && <span className="ch">{r.bags} bags</span>}
                {r.status === 'open' && <span className="ch">{dayLabel(r.needed_by)}</span>}</div>
              {r.status === 'open'
                ? <div className="acts"><a className="btn f" href={`tel:${r.phone}`}>Call to donate</a><DonatedButton id={r.id} /></div>
                : <div className="acts"><span className="ch ok">Already donated</span>{r.donated_by_name && <span className="m small">Thank you, {r.donated_by_name}</span>}</div>}
            </article>))}
          {!error && !list.length && <p className="card m">{st === 'donated' ? 'Nothing here yet.' : st === 'emergency' ? 'No emergency requests right now.' : 'No open requests match. Check back soon.'}</p>}
        </section>
        <aside className="card a-form inline-form" id="post"><h3 style={{ marginBottom: 12 }}>Request blood</h3><RequestForm idp="i-" /></aside>
        <div className="a-promo"><Promo /></div>
      </div>
    </div>);
}
