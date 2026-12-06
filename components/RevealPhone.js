'use client';
import { useState } from 'react';
import { revealPhone } from '@/app/donors/actions';
export default function RevealPhone({ id }) {
  const [phone, setPhone] = useState(null);
  if (phone) return <a className="btn f" href={`tel:${phone}`}>{phone}</a>;
  return <button className="btn" onClick={async () => setPhone(await revealPhone(id))}>Show number</button>;
}
