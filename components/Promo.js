import Link from 'next/link';
export default function Promo() {
  return (
    <div className="card promo">
      <strong>Assunnah Blood Foundation</strong>
      <h3>Volunteer-run. Free for every patient.</h3>
      <p>Join our team, host a donation camp, or support our work.</p>
      <Link className="btn white" href="/about#volunteer">Join the foundation</Link>
    </div>
  );
}
