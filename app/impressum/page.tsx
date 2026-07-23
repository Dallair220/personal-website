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

        <h2 className='mt-10 text-lg font-semibold'>
          Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
        </h2>
        <address className='mt-4 not-italic leading-relaxed text-slate-600'>
          {site.name}
          <br />
          Kendenicher Str. 4
          <br />
          50969 Köln
        </address>

        <h2 className='mt-10 text-lg font-semibold'>Haftung für Inhalte</h2>
        <p className='mt-4 leading-relaxed text-slate-600'>
          Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach
          den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG bin ich als Diensteanbieter
          jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
          überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
        </p>

        <h2 className='mt-10 text-lg font-semibold'>Haftung für Links</h2>
        <p className='mt-4 leading-relaxed text-slate-600'>
          Dieses Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen
          Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
          Betreiber der Seiten verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden
          derartige Links umgehend entfernt.
        </p>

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
