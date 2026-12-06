'use client';
import Form from '@/components/Form';
import { Field, GroupSelect } from '@/components/Fields';
import { postRequest } from '@/app/requests/actions';
export default function RequestForm({ action = postRequest, submit = 'Post request', idp = '', onSuccess }) {
  return (
    <Form action={action} submit={submit} onSuccess={onSuccess}>
      <Field idp={idp} label="Patient name" name="patient_name" required maxLength={80} autoComplete="off" />
      <div className="pair">
        <Field idp={idp} label="Hospital" name="hospital" required maxLength={120} autoComplete="off" />
        <Field idp={idp} label="Address" name="address" required maxLength={150} placeholder="Area, city" autoComplete="off" />
      </div>
      <div className="two">
        <GroupSelect idp={idp} />
        <Field idp={idp} label="Hemoglobin" name="hemoglobin" type="number" step="0.1" min="3" max="25" inputMode="decimal" placeholder="g/dL (optional)" />
      </div>
      <div className="two">
        <Field idp={idp} label="Needed by" name="needed_by" type="date" required />
        <Field idp={idp} label="Contact" name="phone" type="tel" inputMode="tel" placeholder="01XXXXXXXXX" required autoComplete="tel" />
      </div>
      <div><label htmlFor={idp + 'note'}>Note (optional)</label><textarea id={idp + 'note'} name="note" rows="2" maxLength="500" className="in" /></div>
      <label className="check" htmlFor={idp + 'emergency'}><input id={idp + 'emergency'} type="checkbox" name="emergency" /> This is an emergency</label>
    </Form>
  );
}
