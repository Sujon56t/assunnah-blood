import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth';
import Form from '@/components/Form';
import { Field } from '@/components/Fields';
import { login } from '../actions';
export const metadata = { title: 'Admin login', robots: { index: false } };
export default async function Login() {
  if (await isAdmin()) redirect('/admin');
  return (
    <div className="w sec" style={{ paddingTop: 56, maxWidth: 440 }}>
      <div className="card"><h1 style={{ fontSize: 26, marginBottom: 16 }}>Admin login</h1>
        <Form action={login} submit="Log in"><Field label="Password" name="password" type="password" required autoComplete="current-password" /></Form></div>
    </div>);
}
