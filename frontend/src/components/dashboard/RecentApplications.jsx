import { Link } from 'react-router-dom';
import { formatDate } from '../../lib/format.js';
import StatusBadge from '../StatusBadge.jsx';

export default function RecentApplications({ items }) {
  return (
    <ul className="flex flex-col divide-y divide-border">
      {items.map((app) => (
        <li key={app.id}>
          <Link
            to={`/applications/${app.id}`}
            className="flex items-center gap-3 py-3 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted font-display text-sm font-semibold text-foreground"
              aria-hidden="true"
            >
              {app.companyName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{app.companyName}</p>
              <p className="truncate text-xs text-muted-foreground">
                {app.jobRole} · Applied {formatDate(app.applicationDate)}
              </p>
            </div>
            <StatusBadge status={app.status} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
