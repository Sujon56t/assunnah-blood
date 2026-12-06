import Link from 'next/link';
import { GROUPS, label, dayLabel } from '@/lib/util';
import { fetchHome, safe } from '@/lib/data';
import ErrorNote from '@/components/ErrorNote';
export const revalidate = 30;
export default async function Home() {
  const [home, error] = await safe(fetchHome);
  const urgent = home?.urgent ?? [];
  const counts = {}; let total = 0;
  (home?.groups ?? []).forEach((g) => { counts[g.blood_group] = g.n; total += g.n; });
  return (<>
    <div className="herobg"><section className="w hero">
      <div><span className="ch">Assunnah Blood Foundation</span>
        <h1>Someone near you needs blood today.</h1>
        <p className="lead">Post a request in minutes, or register as a donor and be the reason a family goes home together.</p>
        <div className="row" style={{ marginTop: 28 }}>
          <Link className="btn f" href="/requests">View blood requests</Link>
          <Link className="btn" href="/donors">Find donors</Link></div></div>
      <div className="card emgcard stack"><div className="head"><strong style={{ flex: 1 }}>Emergency requests</strong><span className="ch emg">Urgent</span></div>
        {urgent.map((r) => (
          <Link key={r.id} href="/requests?status=emergency" className="head"><span className="bg">{label(r.blood_group)}</span>
            <div><strong>{r.hospital}</strong><p className="m small">{dayLabel(r.needed_by)}{r.hemoglobin ? ` · Hb ${r.hemoglobin}` : ''}</p></div></Link>))}
        {!urgent.length && <p className="m">No emergency requests right now.</p>}
        <Link className="btn" href="/requests?status=emergency">See emergency requests</Link></div>
    </section></div>
    {error && <div className="w"><ErrorNote msg={error} /></div>}
    <section className="w sec"><h2>Find donors by blood group</h2>
      <div className="tiles">{GROUPS.map((g) => (
        <Link key={g} className="card tile" href={`/donors?group=${encodeURIComponent(g)}`}><span className="bg">{label(g)}</span><p className="m small">{counts[g] || 0} donors</p></Link>))}</div></section>
    <section className="w sec"><h2>How it works</h2>
      <div className="grid3">
        <div className="card"><h3>1. Submit a request</h3><p className="m">Fill the short form with blood group, hospital and date.</p></div>
        <div className="card"><h3>2. It appears on the feed</h3><p className="m">Emergency requests are shown first, so donors see them quickly.</p></div>
        <div className="card"><h3>3. Donor connects with you</h3><p className="m">Call directly and confirm the donation.</p></div></div></section>
    <section className="w sec"><div className="band">
      <div><h2>About Assunnah Blood Foundation</h2><p>We are a volunteer network of donors, students and organisers who believe no patient should wait for blood. Requests are free, and our team verifies donors by phone.</p>
        <div className="row" style={{ marginTop: 24 }}><Link className="btn white" href="/about#volunteer">Join as volunteer</Link><Link className="btn white" href="/about#contact">Support our work</Link></div></div>
      <div className="stats"><div><strong>{total}</strong><p>Registered donors</p></div><div><strong>{home?.donated ?? 0}</strong><p>Requests donated</p></div><div><strong>{home?.open ?? 0}</strong><p>Open requests</p></div></div>
    </div></section>
  </>);
}
