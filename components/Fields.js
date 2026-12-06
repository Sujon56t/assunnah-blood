import { GROUPS, label } from '@/lib/util';
// idp = id prefix, so one form can exist twice on a page (inline + modal) without duplicate ids
export const Field = ({ label: l, name, id, idp = '', ...p }) => (
  <div><label htmlFor={idp + (id || name)}>{l}</label><input id={idp + (id || name)} name={name} className="in" {...p} /></div>
);
export const GroupSelect = ({ name = 'blood_group', idp = '' }) => (
  <div><label htmlFor={idp + name}>Blood group</label>
    <select id={idp + name} name={name} className="in" required defaultValue="">
      <option value="" disabled>Select</option>{GROUPS.map((g) => <option key={g} value={g}>{label(g)}</option>)}
    </select></div>
);
