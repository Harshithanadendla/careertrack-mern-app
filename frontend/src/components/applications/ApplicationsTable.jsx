import { CalendarClock, MapPin, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../lib/format.js';
import { buttonClass } from '../../lib/ui.js';
import StatusSelect from '../StatusSelect.jsx';

function Actions({ app, onDelete, disabled }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Link to={`/applications/${app.id}/edit`} className={buttonClass('ghost', 'icon')}>
        <Pencil className="size-4" aria-hidden="true" />
        <span className="sr-only">Edit {app.companyName}</span>
      </Link>
      <button type="button" disabled={disabled} onClick={() => onDelete(app)} className={buttonClass('ghost', 'icon', 'hover:text-destructive')}>
        <Trash2 className="size-4" aria-hidden="true" />
        <span className="sr-only">Delete {app.companyName}</span>
      </button>
    </div>
  );
}

export default function ApplicationsTable({ items, onStatusChange, onDelete, pendingId }) {
  return (
    <>
      <table className="hidden w-full text-sm md:table">
        <thead>
          <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
            <th scope="col" className="py-3 pr-4 pl-5 font-medium">Company & role</th>
            <th scope="col" className="px-4 py-3 font-medium">Type</th>
            <th scope="col" className="px-4 py-3 font-medium">Applied</th>
            <th scope="col" className="px-4 py-3 font-medium">Interview</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
            <th scope="col" className="py-3 pr-5 pl-4 text-right font-medium">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {items.map((app) => (
            <tr key={app.id} className="transition-colors hover:bg-muted/40">
              <td className="py-3 pr-4 pl-5">
                <Link to={`/applications/${app.id}`} className="group flex flex-col rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                  <span className="font-medium text-foreground group-hover:underline">{app.companyName}</span>
                  <span className="text-xs text-muted-foreground">
                    {app.jobRole}
                    {app.location && ` · ${app.location}`}
                  </span>
                </Link>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{app.jobType}</td>
              <td className="px-4 py-3 tabular-nums text-muted-foreground">{formatDate(app.applicationDate)}</td>
              <td className="px-4 py-3 text-muted-foreground">
                {app.interviewDate ? (
                  <span className="tabular-nums">
                    {new Date(app.interviewDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                ) : (
                  '—'
                )}
              </td>
              <td className="px-4 py-3">
                <StatusSelect
                  label={`Status for ${app.companyName}`}
                  value={app.status}
                  disabled={pendingId === app.id}
                  onChange={(status) => onStatusChange(app, status)}
                  className="w-36"
                />
              </td>
              <td className="py-3 pr-5 pl-4">
                <Actions app={app} onDelete={onDelete} disabled={pendingId === app.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="flex flex-col divide-y divide-border md:hidden">
        {items.map((app) => (
          <li key={app.id} className="flex flex-col gap-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <Link to={`/applications/${app.id}`} className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{app.companyName}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {app.jobRole} · {app.jobType}
                </p>
              </Link>
              <Actions app={app} onDelete={onDelete} disabled={pendingId === app.id} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="tabular-nums">Applied {formatDate(app.applicationDate)}</span>
                {app.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3" aria-hidden="true" />
                    {app.location}
                  </span>
                )}
                {app.interviewDate && (
                  <span className="flex items-center gap-1">
                    <CalendarClock className="size-3" aria-hidden="true" />
                    {new Date(app.interviewDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                )}
              </div>
              <StatusSelect
                label={`Status for ${app.companyName}`}
                value={app.status}
                disabled={pendingId === app.id}
                onChange={(status) => onStatusChange(app, status)}
                className="w-36"
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
