import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { site } from '@/lib/data';

export default function Kontakt() {
  return (
    <section
      id='kontakt'
      aria-labelledby='kontakt-heading'
      className='scroll-mt-10 border-t border-slate-200/70 py-16 sm:py-24'
    >
      <div className='mx-auto max-w-content px-5 sm:px-8'>
        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-steel-600'>Kontakt</p>

        <h2 id='kontakt-heading' className='mt-4 text-2xl font-semibold tracking-tighter sm:text-3xl'>
          <a
            href={`mailto:${site.email}`}
            className='text-navy-900 underline decoration-steel-300 decoration-2 underline-offset-[8px] transition-colors hover:text-steel-600'
          >
            {site.email}
          </a>
        </h2>

        <p className='mt-5 max-w-2xl leading-relaxed text-slate-600'>
          Per E-Mail oder auf LinkedIn. Ich freue mich auf Ihre Nachricht.
        </p>

        <div className='mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-7 text-sm'>
          <a
            href={site.github}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-2 text-slate-600 transition-colors hover:text-navy-900'
          >
            <FaGithub aria-hidden className='text-base text-steel-600' />
            github.com/{site.githubHandle}
          </a>
          <a
            href={site.linkedin}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-2 text-slate-600 transition-colors hover:text-navy-900'
          >
            <FaLinkedinIn aria-hidden className='text-base text-steel-600' />
            linkedin.com/in/{site.linkedinHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
