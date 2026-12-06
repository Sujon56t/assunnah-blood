'use client';
export default function ConfirmButton({ message, children, className = 'btn danger' }) {
  return <button className={className} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>{children}</button>;
}
