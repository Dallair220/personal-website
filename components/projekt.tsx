import Section from './section';
import { project } from '@/lib/data';

export default function Projekt() {
  return (
    <Section id='projekt' eyebrow='Projekt-Highlight' title={project.title}>
      <div className='overflow-hidden rounded-2xl bg-navy-900'>
        <div className='p-7 sm:p-10 lg:p-12'>
          <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2'>
            <h3 className='text-lg font-medium text-white sm:text-xl'>{project.subtitle}</h3>
            <span className='rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-steel-200'>
              {project.period}
            </span>
          </div>

          <p className='mt-5 max-w-3xl leading-relaxed text-slate-300'>{project.summary}</p>

          <dl className='mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 border-t border-white/10 pt-9 sm:grid-cols-3'>
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className='sr-only'>{metric.label}</dt>
                <dd>
                  <span className='block whitespace-nowrap text-[1.375rem] font-semibold tracking-tighter text-white sm:text-4xl'>
                    {metric.value}
                  </span>
                  <span className='mt-1.5 block text-sm leading-snug text-slate-400'>
                    {metric.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className='mt-10 border-t border-white/10 pt-9'>
            <h4 className='text-xs font-semibold uppercase tracking-[0.18em] text-steel-300'>
              Schwerpunkte
            </h4>
            <ul className='mt-5 grid gap-3 sm:grid-cols-2 sm:gap-x-10'>
              {project.highlights.map((highlight) => (
                <li key={highlight} className='flex gap-3 text-slate-300'>
                  <span
                    aria-hidden
                    className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-steel-400'
                  />
                  <span className='leading-relaxed'>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className='mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-9'>
            {project.stack.map((tech) => (
              <li
                key={tech}
                className='rounded-md bg-white/[0.07] px-2.5 py-1 text-xs font-medium text-slate-300'
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
