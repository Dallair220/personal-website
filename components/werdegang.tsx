import Section from './section';
import { timeline } from '@/lib/data';

export default function Werdegang() {
  return (
    <Section id='werdegang' eyebrow='Werdegang' title='Aktuelle Arbeit und Stationen'>
      <ol className='space-y-10 border-l border-slate-200 pl-7 sm:pl-9'>
        {timeline.map((entry) => (
          <li key={entry.title} className='relative'>
            <span
              aria-hidden
              className='absolute -left-[2.05rem] top-1.5 h-2.5 w-2.5 rounded-full bg-steel-500 ring-4 ring-white sm:-left-[2.55rem]'
            />
            <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
              <h3 className='text-base font-semibold sm:text-lg'>{entry.title}</h3>
              {entry.period && (
                <span className='text-sm tabular-nums text-slate-500'>{entry.period}</span>
              )}
            </div>
            <p className='mt-1 text-sm font-medium text-steel-600'>{entry.org}</p>
            <p className='mt-3 max-w-3xl leading-relaxed text-slate-600'>{entry.description}</p>
            {entry.points && (
              <ul className='mt-4 max-w-3xl space-y-2'>
                {entry.points.map((point) => (
                  <li key={point} className='flex gap-3 text-slate-600'>
                    <span
                      aria-hidden
                      className='mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-steel-400'
                    />
                    <span className='leading-relaxed'>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
