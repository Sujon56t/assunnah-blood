'use client';
import Form from '@/components/Form';
import { Field, GroupSelect } from '@/components/Fields';
import { registerDonor } from '@/app/donors/actions';
export default function DonorForm({ idp = '', onSuccess }) {
  return (
    <Form action={registerDonor} submit="Add me as donor" onSuccess={onSuccess}>
      <Field idp={idp} label="Full name" name="name" required maxLength={80} autoComplete="name" />
      <div className="two">
        <GroupSelect idp={idp} />
        <Field idp={idp} label="Phone" name="phone" type="tel" inputMode="tel" placeholder="01XXXXXXXXX" required autoComplete="tel" />
      </div>
      <Field idp={idp} label="Address" name="address" required maxLength={150} placeholder="Area, city" autoComplete="off" />
      <Field idp={idp} label="Last donated (optional)" name="last_donated" type="date" />
    </Form>
  );
}
