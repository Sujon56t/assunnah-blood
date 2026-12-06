import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ModalsProvider } from '@/components/Modals';
import SiteHeader from '@/components/SiteHeader';
const font = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '600', '700', '800'], display: 'swap' });
export const metadata = {
  title: 'Assunnah Blood Foundation — Blood donors & requests',
  description: 'Post a blood request in minutes or find a matching donor near you. Free, volunteer-run blood support in Bangladesh.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#B3122B' };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body className={font.className}><ModalsProvider>
      <SiteHeader />
      <main>{children}</main>
      <footer><div className="w foot">
        <div><strong>Assunnah Blood Foundation</strong><p>A volunteer-run foundation connecting blood donors with patients across Bangladesh, free of charge.</p></div>
        <div><p>Helpline <a href="tel:01700000000">01700 000 000</a></p><p><a href="mailto:info@assunnahblood.org">info@assunnahblood.org</a></p><p>Dhaka, Bangladesh</p></div>
      </div></footer>
    </ModalsProvider></body></html>
  );
}
