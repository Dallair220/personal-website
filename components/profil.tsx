import Section from './section';
import { profileText } from '@/lib/data';

export default function Profil() {
  return (
    <Section id='profil' eyebrow='Kurzprofil' title='Wer ich bin'>
      <div className='max-w-3xl space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg'>
        {profileText.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
