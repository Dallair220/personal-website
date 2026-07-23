import Section from './section';
import { skillGroups } from '@/lib/data';

export default function Kompetenzen() {
  return (
    <Section id='kompetenzen' eyebrow='Kompetenzen' title='Technologien und Arbeitsweise'>
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className='rounded-xl border border-slate-200 p-6 transition-colors hover:border-steel-300'
          >
            <h3 className='text-sm font-semibold uppercase tracking-[0.14em] text-steel-600'>
              {group.title}
            </h3>
            <ul className='mt-4 flex flex-wrap gap-2'>
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className='rounded-md bg-slate-100 px-2.5 py-1 text-sm text-navy-900'
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
