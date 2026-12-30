import { useId } from 'react';
import { cn } from '../../lib/cn.js';
import { SECTIONS } from '../../content/index.js';

const VARIANTS = {
  primary: 'bg-brand-solid text-white shadow-sm hover:brightness-110',
  outline: 'border border-line bg-surface text-ink hover:bg-raised',
  ghost: 'text-mute hover:bg-raised hover:text-ink',
  white: 'bg-white text-night hover:bg-white/90',
  danger: 'bg-bad-soft text-bad hover:brightness-95',
};
export function Button({ variant = 'primary', className, href, ...props }) {
  const Tag = href ? 'a' : 'button';
  return <Tag href={href} type={href ? undefined : 'button'} {...props}
    className={cn('inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-[15px] leading-tight font-medium transition active:scale-[.98] disabled:pointer-events-none disabled:opacity-45', VARIANTS[variant], className)} />;
}

export const Card = ({ as: Tag = 'div', className, ...props }) => <Tag {...props} className={cn('rounded-2xl border border-line bg-surface shadow-card', className)} />;

export const Bar = ({ value, label, className, fill }) => (
  <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className={cn('h-2 overflow-hidden rounded-full bg-raised', className)}>
    <i className={cn('block h-full rounded-full bg-brand transition-[width] duration-500', fill)} style={{ width: `${value}%` }} />
  </div>
);

/** Ring that fills with the number of finished sections, then becomes a tick. */
export function Ring({ n, of = SECTIONS.length, size = 20, className }) {
  const full = n >= of, r = 8, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" className={cn('flex-none text-brand', className)} role="img" aria-label={full ? 'Complete' : `${n} of ${of} sections done`}>
      {full ? <><circle cx="10" cy="10" r="9.5" fill="currentColor" /><path d="M6 10.4l2.7 2.6L14 7.6" fill="none" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></>
        : <><circle cx="10" cy="10" r={r} fill="none" stroke="var(--line)" strokeWidth="2.5" />{n > 0 && <circle cx="10" cy="10" r={r} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`${c * n / of} ${c}`} transform="rotate(-90 10 10)" />}</>}
    </svg>
  );
}

const PATHS = {
  flag: 'M6 21V4M6 5h11l-2.5 4L17 13H6',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6L6 18',
  right: 'M5 12h14M13 6l6 6-6 6', left: 'M19 12H5M11 6l-6 6 6 6', down: 'M6 9l6 6 6-6',
  play: 'M8 5.5v13l10.5-6.5z', pause: 'M8 5v14M16 5v14', again: 'M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5',
  award: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13.5L7.5 21l4.5-2.5 4.5 2.5-1.5-7.5',
  check: 'M5 12.5l4.5 4.5L19 7.5', lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6h5.4c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3z',
};
export const Icon = ({ name, className }) => (
  <svg viewBox="0 0 24 24" className={cn('size-5 flex-none', className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[name]} /></svg>
);

export const Logo = ({ className }) => (
  <span className={cn('inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight', className)}>
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#4f46e5" /><path d="M6 16c4.5 0 4.5-6 9-6s5 12 9.5 12" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" /><circle cx="25" cy="22" r="3" fill="#7dd3fc" /></svg>
    CodeEasy
  </span>
);

/** Labelled input that works with React Hook Form's register(). */
export function Field({ label, error, hint, action, className, ...input }) {
  const id = useId();
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between text-sm"><label htmlFor={id} className="font-medium">{label}</label>{action}</div>
      <input id={id} aria-invalid={Boolean(error)} aria-describedby={error || hint ? `${id}-note` : undefined} {...input}
        className={cn('min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 text-base transition placeholder:text-mute/70 focus:border-brand focus:ring-3 focus:ring-brand/20 focus:outline-none', error && 'border-bad focus:border-bad focus:ring-bad/20')} />
      {(error || hint) && <p id={`${id}-note`} className={cn('mt-1.5 text-sm text-mute', error && 'text-bad')}>{error ?? hint}</p>}
    </div>
  );
}

export const inputClass = 'min-h-10 rounded-lg border border-line bg-surface px-2.5 font-mono text-base focus:border-brand focus:ring-3 focus:ring-brand/20 focus:outline-none';
