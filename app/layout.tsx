import './globals.css';
import type { Metadata, Viewport } from 'next';
import { LocaleProvider } from '@/lib/i18n/LocaleProvider';
import { getLocaleFromCookie } from '@/lib/session';

export const metadata: Metadata = {
  title: 'Shqip Match — Dating für Albaner in der Schweiz',
  description:
    'Die Dating-App für die albanische Diaspora in der Schweiz. Finde Menschen aus Kosovo, Albanien, Nordmazedonien, Montenegro und Südserbien — direkt vor deiner Tür.',
};

export const viewport: Viewport = {
  themeColor: '#E41E20',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = getLocaleFromCookie();
  return (
    <html lang={locale}>
      <body className="min-h-screen">
        <LocaleProvider initialLocale={locale}>
          <div className="mx-auto flex min-h-screen max-w-md flex-col bg-paper">
            {children}
          </div>
        </LocaleProvider>
      </body>
    </html>
  );
}
