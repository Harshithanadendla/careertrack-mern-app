import { Link } from 'react-router-dom';
import { relativeDay } from '../lib/format.js';

function DateTile({ iso, muted }) {
  const d = new Date(iso);
  return (
    <span
      className={`flex w-12 shrink-0 flex-col items-center rounded-md border py-1 ${
        muted ? 'border-border bg-background text-muted-foreground' : 'border-accent/40 bg-accent/10 text-foreground'
      }`}
    >
      <span className="text-[11px] font-medium uppercase tracking-wide">
        {d.toLocaleString('en-US', { month: 'short' })}
      </span>
      <span className="font-display text-lg leading-tight font-semibold tabular-nums">{d.getDate()}</span>
    </span>
  );
}

export default function InterviewList({ items, muted = false }) {
  return (
    <ul className="flex flex-col divide-y divide-border">
      {items.map((app) => (
        <li key={app.id}>
          <Link
            to={`/applications/${app.id}`}
            className="flex items-center gap-3 py-3 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <DateTile iso={app.interviewDate} muted={muted} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{app.companyName}</p>
              <p className="truncate text-xs text-muted-foreground">
                {app.interviewRound || 'Interview'} · {app.jobRole}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-0.5 text-right">
              <span className={`text-xs font-medium ${muted ? 'text-muted-foreground' : 'text-accent-strong'}`}>
                {relativeDay(app.interviewDate)}
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">
                {new Date(app.interviewDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
