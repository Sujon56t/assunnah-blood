'use client';
import { useState } from 'react';
import Form from '@/components/Form';
import { Field } from '@/components/Fields';
import { markDonated } from '@/app/requests/actions';
export default function DonatedButton({ id }) {
  const [open, setOpen] = useState(false);
  if (!open) return <button className="btn" onClick={() => setOpen(true)}>I donated</button>;
  return (
    <div className="card stack" style={{ width: '100%', background: 'var(--bg)' }}>
      <strong>Thank you for donating</strong>
      <p className="m small">Enter your name and number so the foundation can confirm. Your number is not shown publicly.</p>
      <Form action={markDonated.bind(null, id)} submit="Save">
        <Field label="Your name" name="donor_name" id={`dn-${id}`} required />
        <Field label="Your phone" name="donor_phone" id={`dp-${id}`} type="tel" placeholder="01XXXXXXXXX" required />
      </Form>
      <button className="btn" onClick={() => setOpen(false)}>Cancel</button>
    </div>
  );
}
