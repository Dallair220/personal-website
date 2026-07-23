import Image from 'next/image';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { LuMail, LuMapPin } from 'react-icons/lu';
import portrait from '@/public/portrait.jpg';
import { site } from '@/lib/data';

export default function Hero() {
  return (
    <section id='start' className='scroll-mt-16'>
      <div className='mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-24'>
        <div className='flex items-center gap-5 sm:gap-8'>
          <Image
            src={portrait}
            alt={`Porträt von ${site.name}`}
            priority
            quality={90}
            sizes='(min-width: 640px) 128px, 80px'
            className='h-20 w-20 shrink-0 rounded-2xl object-cover ring-1 ring-slate-200 sm:h-32 sm:w-32'
          />

          <div className='min-w-0'>
            <h1 className='animate-fade-up text-3xl font-semibold sm:text-5xl'>{site.name}</h1>
            <p className='animate-fade-up animate-delay-1 mt-2 text-lg font-medium text-steel-600 sm:mt-3 sm:text-xl'>
              {site.role}
            </p>
          </div>
        </div>

        <p className='animate-fade-up animate-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:mt-8 sm:text-lg'>
          {site.tagline}
        </p>
        <p className='animate-fade-up animate-delay-2 mt-4 flex items-center gap-1.5 text-sm text-slate-500'>
          <LuMapPin aria-hidden className='text-steel-500' />
          {site.location}, Deutschland
        </p>

        <div className='animate-fade-up animate-delay-3 mt-9 flex flex-wrap items-center gap-3'>
          <a
            href={`mailto:${site.email}`}
            className='inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-800'
          >
            <LuMail aria-hidden className='text-base' />
            {site.email}
          </a>
          <a
            href={site.github}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:border-steel-400 hover:bg-steel-50'
          >
            <FaGithub aria-hidden className='text-base' />
            GitHub
          </a>
          <a
            href={site.linkedin}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:border-steel-400 hover:bg-steel-50'
          >
            <FaLinkedinIn aria-hidden className='text-base' />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
