import Section from './section';
import { focusAreas, profileText } from '@/lib/data';

export default function Profil() {
  return (
    <Section id='profil' eyebrow='Kurzprofil' title='Wer ich bin'>
      <div className='max-w-3xl space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg'>
        {profileText.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className='mt-10'>
        <h3 className='text-sm font-semibold uppercase tracking-[0.14em] text-steel-600'>
          Schwerpunkte
        </h3>
        <ul className='mt-4 flex max-w-3xl flex-wrap gap-2'>
          {focusAreas.map((area) => (
            <li key={area} className='rounded-md bg-slate-100 px-2.5 py-1 text-sm text-navy-900'>
              {area}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
