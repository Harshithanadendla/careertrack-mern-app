import { cardClass } from '../../lib/ui.js';

export default function StatCard({ label, value, dot, hint }) {
  return (
    <div className={`${cardClass} flex flex-col gap-3 p-4`}>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {dot && <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />}
        {label}
      </div>
      <p className="font-display text-3xl font-semibold tabular-nums text-foreground">{value}</p>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
