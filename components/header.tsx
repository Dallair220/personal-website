'use client';

import Link from 'next/link';
import clsx from 'clsx';
import { links, site } from '@/lib/data';
import { useActiveSection } from '@/lib/hooks';

const sectionIds = links.map((link) => link.hash.slice(1));

export default function Header() {
  const active = useActiveSection(sectionIds);

  return (
    <header className='sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-md'>
      <div className='mx-auto flex h-16 max-w-content items-center gap-3 px-5 sm:gap-8 sm:px-8'>
        <Link
          href='/#start'
          className='shrink-0 text-[0.95rem] font-semibold tracking-tighter text-navy-900'
        >
          {site.name}
        </Link>

        <nav
          aria-label='Hauptnavigation'
          className='-mr-1 flex min-w-0 flex-1 items-center justify-start gap-0.5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] sm:justify-end sm:gap-1 [&::-webkit-scrollbar]:hidden'
        >
          {links.map((link) => {
            const isActive = active === link.hash.slice(1);
            return (
              <Link
                key={link.hash}
                href={`/${link.hash}`}
                aria-current={isActive ? 'true' : undefined}
                className={clsx(
                  'whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'bg-steel-50 font-medium text-navy-900'
                    : 'text-slate-500 hover:text-navy-900'
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
