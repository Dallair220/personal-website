import clsx from 'clsx';

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({ id, eyebrow, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={clsx('scroll-mt-16 border-t border-slate-200/70 py-16 sm:py-24', className)}
    >
      <div className='mx-auto max-w-content px-5 sm:px-8'>
        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-steel-600'>{eyebrow}</p>
        <h2 id={`${id}-heading`} className='mt-3 text-2xl font-semibold sm:text-[2rem] sm:leading-tight'>
          {title}
        </h2>
        <div className='mt-8 sm:mt-10'>{children}</div>
      </div>
    </section>
  );
}
