import { statusMeta } from '../lib/constants.js';

export default function StatusBadge({ status }) {
  const meta = statusMeta(status);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground">
      <span className={`size-2 rounded-full ${meta.dot}`} aria-hidden="true" />
      {meta.value}
    </span>
  );
}
