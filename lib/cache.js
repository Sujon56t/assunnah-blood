import { revalidatePath, revalidateTag } from 'next/cache';
// Call after any write so every page shows fresh data.
export function bust() {
  revalidateTag('requests');
  revalidateTag('donors');
  revalidatePath('/');
  revalidatePath('/admin');
}
