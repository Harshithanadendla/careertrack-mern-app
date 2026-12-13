import { STATUSES } from '../../lib/constants.js';

export default function PipelineBar({ byStatus, total }) {
  return (
    <div className="flex flex-col gap-3">
      <div
        className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full bg-muted"
        role="img"
        aria-label={STATUSES.map((s) => `${s.value}: ${byStatus[s.value] ?? 0}`).join(', ')}
      >
        {total > 0 &&
          STATUSES.map((s) => {
            const count = byStatus[s.value] ?? 0;
            if (!count) return null;
            return <span key={s.value} className={s.dot} style={{ width: `${(count / total) * 100}%` }} />;
          })}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
        {STATUSES.map((s) => (
          <li key={s.value} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className={`size-2 rounded-full ${s.dot}`} aria-hidden="true" />
            {s.value}
            <span className="font-medium tabular-nums text-foreground">{byStatus[s.value] ?? 0}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
