export const cn = (...classes) => classes.filter(Boolean).join(' ');

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60';

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'border border-border bg-surface text-foreground hover:bg-muted',
  ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
  danger: 'bg-destructive text-primary-foreground hover:bg-destructive/90',
};

const sizes = {
  sm: 'h-8 px-3',
  md: 'h-10 px-4',
  icon: 'size-8',
};

export const buttonClass = (variant = 'primary', size = 'md', extra = '') =>
  cn(base, variants[variant], sizes[size], extra);

export const inputClass =
  'h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 aria-[invalid=true]:border-destructive';

export const cardClass = 'rounded-xl border border-border bg-surface';
