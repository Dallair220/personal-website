import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { site } from '@/lib/data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const title = `${site.name} · Fullstack-Entwickler React & Node.js`;
const description =
  'Paul Hermann, Fullstack-Entwickler aus Köln. Webanwendungen mit React, Next.js, TypeScript und Node.js, Features komplett von der Oberfläche über API und Rechte bis zum Release. KI-gestützt mit Claude Code.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description,
  keywords: [
    'Fullstack-Entwickler Köln',
    'Fullstack-Entwickler',
    'React Entwickler',
    'Next.js Entwickler',
    'Node.js Entwickler',
    'TypeScript Entwickler',
    'Softwareentwickler Köln',
    'Webentwicklung Köln',
    'NestJS',
    'Claude Code',
    'KI-gestützte Entwicklung',
    'Paul Hermann',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: site.url,
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='de' className={inter.variable}>
      <body className='flex min-h-screen flex-col font-sans'>
        <a
          href='#profil'
          className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white'
        >
          Zum Inhalt springen
        </a>
        <Header />
        <main className='flex-1'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
