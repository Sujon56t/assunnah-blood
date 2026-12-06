'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [['/', 'Home'], ['/requests', 'Blood Requests'], ['/donors', 'Find Donors'], ['/about', 'About Us']];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const on = (href) => (href === '/' ? path === '/' : path.startsWith(href));
  const links = LINKS.map(([href, text]) => (
    <Link key={href} href={href} className={on(href) ? 'on' : ''} aria-current={on(href) ? 'page' : undefined}>{text}</Link>
  ));
  return (
    <header className="top">
      <div className="w bar">
        <Link href="/" className="logo">
          <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C12 2 5 10 5 15a7 7 0 0014 0c0-5-7-13-7-13z" fill="#B3122B" /></svg>
          <span>Assunnah<br />Blood Foundation</span>
        </Link>
        <nav className="dnav" aria-label="Main">{links}</nav>
        <button type="button" className="burger" aria-expanded={open} aria-controls="mnav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && <nav id="mnav" className="w mnav" aria-label="Main">{links}</nav>}
    </header>
  );
}
