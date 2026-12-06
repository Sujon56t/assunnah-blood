'use client';
import { useActionState, useEffect, useRef, startTransition } from 'react';
// Submits through JavaScript so the fields are NOT cleared when validation fails.
export default function Form({ action, submit, onSuccess, children }) {
  const [state, run, pending] = useActionState(action, null);
  const ref = useRef(null);
  useEffect(() => {
    if (!state?.ok) return;
    ref.current?.reset();
    if (!onSuccess) return;
    const t = setTimeout(onSuccess, 1500);
    return () => clearTimeout(t);
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <form ref={ref} className="stack"
      onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => run(fd)); }}>
      {children}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      {state?.message && <p role="status" className={state.ok ? 'okmsg' : 'err'}>{state.message}</p>}
      <button className="btn f" disabled={pending}>{pending ? 'Sending…' : submit}</button>
    </form>
  );
}
