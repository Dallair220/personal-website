import Link from 'next/link';
import { site } from '@/lib/data';

export default function Footer() {
  return (
    <footer className='border-t border-slate-200/70 bg-navy-50/50'>
      <div className='mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-8 text-sm text-slate-500 sm:px-8'>
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <div className='flex gap-6'>
          <a href={`mailto:${site.email}`} className='transition-colors hover:text-navy-900'>
            {site.email}
          </a>
          <Link href='/impressum' className='transition-colors hover:text-navy-900'>
            Impressum
          </Link>
        </div>
      </div>
    </footer>
  );
}
