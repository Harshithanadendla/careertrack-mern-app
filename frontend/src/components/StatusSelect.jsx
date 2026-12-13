import { STATUSES, statusMeta } from '../lib/constants.js';
import { cn } from '../lib/ui.js';

export default function StatusSelect({ value, onChange, disabled, label, className = '' }) {
  const meta = statusMeta(value);
  return (
    <div className={cn('relative inline-flex items-center', className)}>
      <span
        className={`pointer-events-none absolute left-2.5 size-2 rounded-full ${meta.dot}`}
        aria-hidden="true"
      />
      <select
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 w-full cursor-pointer appearance-none rounded-full border border-border bg-background py-0 pr-7 pl-6 text-xs font-medium text-foreground transition-colors hover:border-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-wait disabled:opacity-60"
      >
        {STATUSES.map((s) => (
          <option key={s.value} value={s.value}>
            {s.value}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-2.5 size-3 text-muted-foreground"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
      >
        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
