import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Impressum',
  description: `Impressum und Anbieterkennzeichnung von ${site.name}.`,
  alternates: { canonical: '/impressum' },
  robots: { index: false, follow: true },
};

export default function Impressum() {
  return (
    <div className='mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-24'>
      <div className='max-w-2xl'>
        <h1 className='text-3xl font-semibold sm:text-4xl'>Impressum</h1>

        <h2 className='mt-12 text-lg font-semibold'>Angaben gemäß § 5 DDG</h2>
        <address className='mt-4 not-italic leading-relaxed text-slate-600'>
          {site.name}
          <br />
          Kendenicher Str. 4
          <br />
          50969 Köln
          <br />
          Deutschland
        </address>

        <h2 className='mt-10 text-lg font-semibold'>Kontakt</h2>
        <p className='mt-4 leading-relaxed text-slate-600'>
          E-Mail:{' '}
          <a
            href={`mailto:${site.email}`}
            className='text-steel-600 underline underline-offset-4 transition-colors hover:text-navy-900'
          >
            {site.email}
          </a>
        </p>

        <h2 className='mt-10 text-lg font-semibold'>Verantwortlich nach § 18 Abs. 2 MStV</h2>
        <p className='mt-4 leading-relaxed text-slate-600'>{site.name}, Anschrift wie oben.</p>

        <Link
          href='/'
          className='mt-14 inline-block text-sm text-steel-600 underline underline-offset-4 transition-colors hover:text-navy-900'
        >
          Zurück zur Startseite
        </Link>
      </div>
    </div>
  );
}
