'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import RequestForm from '@/components/RequestForm';
import DonorForm from '@/components/DonorForm';

const Ctx = createContext(() => {});

function Modal({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current && !ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} className="modal" aria-label={title} onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      <div className="modal-in">
        <div className="modal-head"><h2>{title}</h2><button type="button" className="x" aria-label="Close" onClick={() => ref.current.close()}>×</button></div>
        {children}
      </div>
    </dialog>
  );
}

export function ModalsProvider({ children }) {
  const [open, setOpen] = useState(null);
  const close = () => setOpen(null);
  return (
    <Ctx.Provider value={setOpen}>
      {children}
      {open === 'request' && <Modal title="Request blood" onClose={close}><RequestForm idp="m-" onSuccess={close} /></Modal>}
      {open === 'donor' && <Modal title="Become a donor" onClose={close}><DonorForm idp="m-" onSuccess={close} /></Modal>}
    </Ctx.Provider>
  );
}

// Under 1024px wide this opens the popup. On desktop it goes to the form on the page.
export function OpenModal({ kind, href, className, children }) {
  const setOpen = useContext(Ctx);
  return (
    <Link href={href} className={className}
      onClick={(e) => { if (window.matchMedia('(max-width: 1023px)').matches) { e.preventDefault(); setOpen(kind); } }}>
      {children}
    </Link>
  );
}
