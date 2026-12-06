import Link from 'next/link';
import { GROUPS, label, clean } from '@/lib/util';
import { fetchDonors, safe, PER } from '@/lib/data';
import RevealPhone from '@/components/RevealPhone';
import Promo from '@/components/Promo';
import DonorForm from '@/components/DonorForm';
import ErrorNote from '@/components/ErrorNote';
import { OpenModal } from '@/components/Modals';
export const metadata = { title: 'Find donors — Assunnah Blood Foundation' };
export default async function Donors({ searchParams }) {
  const { group, q: term, page = '1' } = await searchParams;
  const g = GROUPS.includes(group) ? group : '';
  const t = clean(term);
  const p = Math.min(500, Math.max(1, parseInt(page, 10) || 1));
  const [rows, error] = await safe(fetchDonors, g, t, p);
  const data = rows ?? [];
  const more = data.length > PER, list = data.slice(0, PER);
  const href = (n) => `/donors?${new URLSearchParams({ ...(g && { group: g }), ...(t && { q: t }), page: String(n) })}`;
  return (
    <div className="w sec" style={{ paddingTop: 28 }}>
      <div className="head"><h1 className="ptitle" style={{ flex: 1 }}>Find a blood donor</h1>
        <OpenModal kind="donor" href="/donors#register" className="btn f only-mobile">Become a donor</OpenModal></div>
      <p className="m" style={{ margin: '6px 0 16px' }}>Choose a blood group to see available donors.</p>
      <div className="row"><Link className={`ch ${!g ? 'on' : ''}`} href="/donors">All</Link>
        {GROUPS.map((x) => <Link key={x} className={`ch ${g === x ? 'on' : ''}`} href={`/donors?group=${encodeURIComponent(x)}`}>{label(x)}</Link>)}</div>
      <form method="get" role="search" className="searchbar">
        {g && <input type="hidden" name="group" value={g} />}
        <input name="q" className="in" defaultValue={term || ''} placeholder="Search by name or address" aria-label="Search donors" />
        <button className="btn f">Search</button>
        {t && <Link className="btn" href={g ? `/donors?group=${encodeURIComponent(g)}` : '/donors'}>Clear</Link>}
      </form>
      <div className="don-grid">
        <section className="feed a-list">
          {error && <ErrorNote msg={error} />}
          {list.map((d) => (
            <article key={d.id} className="card head"><span className="bg">{label(d.blood_group)}</span>
              <div><strong>{d.name}</strong> {d.verified && <span className="ch ok">Verified</span>}
                <p className="m small">{d.address || [d.area, d.district].filter(Boolean).join(', ')}{d.last_donated && ` · Last donated ${d.last_donated}`}</p></div>
              <RevealPhone id={d.id} /></article>))}
          {!error && !list.length && <p className="card m">No donors found yet. Be the first to register.</p>}
          <div className="pager">{p > 1 && <Link className="btn" href={href(p - 1)}>Previous</Link>}{more && <Link className="btn" href={href(p + 1)}>Next</Link>}</div>
        </section>
        <div className="stack a-side">
          <aside className="card inline-form" id="register"><h3 style={{ marginBottom: 12 }}>Register as a donor</h3><DonorForm idp="i-" /></aside>
          <Promo /></div>
      </div></div>);
}
