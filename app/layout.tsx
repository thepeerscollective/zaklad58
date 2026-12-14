import type { Metadata, Viewport } from 'next';
import '@fontsource/big-shoulders-stencil-display/400';
import '@fontsource/big-shoulders-stencil-display/800';
import '@fontsource/michroma/400.css';
import '@fontsource/yellowtail/400.css';
import '@fontsource-variable/familjen-grotesk/index.css';
import '@fontsource/dm-mono/400.css';
import './globals.css';
import { Footer, Header } from '@/components/chrome';
import { BASE, LANG_BOOT } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Zakład 58, lofty w dawnej fabryce radia w Krakowie', template: '%s, Zakład 58' },
  description: 'Sześć loftów w hali, w której od 1958 robiono radia Taraban. Stroisz radio i każda stacja to inny loft: z gramofonem, wanną, tarasem albo biblioteką.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Zakład 58, lofty w dawnej fabryce radia', description: 'Nastaw radio. Każda stacja to inny loft.', images: [`${BASE}/img/l03.webp`] },
};
export const viewport: Viewport = { themeColor: '#3A2516', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head><script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
