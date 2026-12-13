import { useState } from 'react';
import { ArrowLeft, CalendarClock, Pencil, Trash2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import Spinner from '../components/Spinner.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { useApplicationActions } from '../hooks/useApplicationActions.js';
import { useApplication } from '../hooks/useApplications.js';
import { STATUSES } from '../lib/constants.js';
import { formatDate, formatDateTime, relativeDay } from '../lib/format.js';
import { buttonClass, cn } from '../lib/ui.js';
import { getErrorMessage } from '../services/api.js';

function Detail({ label, children }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground">{children || '—'}</dd>
    </div>
  );
}

export const BackLink = ({ to = '/applications', label = 'Applications' }) => (
  <Link to={to} className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
    <ArrowLeft className="size-4" aria-hidden="true" />
    {label}
  </Link>
);

export default function ApplicationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { application: app, error, isLoading } = useApplication(id);
  const { changeStatus, remove, pendingId } = useApplicationActions();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (isLoading) return <Spinner label="Loading application" className="py-20" />;
  if (error) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p role="alert" className="text-sm text-destructive">{getErrorMessage(error)}</p>
      </div>
    );
  }

  const busy = pendingId === app.id;
  const upcoming = app.interviewDate && new Date(app.interviewDate) >= new Date();

  return (
    <>
      <PageHeader
        eyebrow={<BackLink />}
        title={app.companyName}
        description={`${app.jobRole}${app.location ? ` · ${app.location}` : ''}`}
        actions={
          <>
            <Link to={`/applications/${app.id}/edit`} className={buttonClass('secondary')}>
              <Pencil className="size-4" aria-hidden="true" />
              Edit
            </Link>
            <button type="button" onClick={() => setConfirmOpen(true)} className={buttonClass('secondary', 'md', 'hover:text-destructive')}>
              <Trash2 className="size-4" aria-hidden="true" />
              Delete
            </button>
          </>
        }
      />

      <Section title="Status" description="Select a stage to update this application">
        <div role="radiogroup" aria-label="Application status" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {STATUSES.map((s) => {
            const active = app.status === s.value;
            return (
              <button
                key={s.value}
                type="button"
                role="radio"
                aria-checked={active}
                disabled={busy}
                onClick={() => changeStatus(app, s.value)}
                className={cn(
                  'flex items-center gap-2 rounded-md border px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-wait',
                  active
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-background text-muted-foreground hover:border-muted-foreground hover:text-foreground'
                )}
              >
                <span className={`size-2 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
                {s.value}
              </button>
            );
          })}
        </div>
      </Section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section title="Details" className="lg:col-span-2">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
            <Detail label="Job role">{app.jobRole}</Detail>
            <Detail label="Job type">{app.jobType}</Detail>
            <Detail label="Location">{app.location}</Detail>
            <Detail label="Applied on">{formatDate(app.applicationDate)}</Detail>
            <Detail label="Current status"><StatusBadge status={app.status} /></Detail>
            <Detail label="Last updated">{formatDate(app.updatedAt)}</Detail>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-4">
            <h3 className="text-xs text-muted-foreground">Notes</h3>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-pretty text-foreground">
              {app.notes || <span className="text-muted-foreground">No notes yet.</span>}
            </p>
          </div>
        </Section>

        <Section title="Interview">
          {app.interviewDate ? (
            <div className="flex flex-col gap-3">
              <div className={cn('flex items-start gap-3 rounded-lg border p-4', upcoming ? 'border-accent/40 bg-accent/10' : 'border-border bg-background')}>
                <CalendarClock className={cn('mt-0.5 size-5 shrink-0', upcoming ? 'text-accent-strong' : 'text-muted-foreground')} aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-medium text-foreground">{app.interviewRound || 'Interview'}</p>
                  <p className="text-sm text-muted-foreground">{formatDateTime(app.interviewDate)}</p>
                  <p className={cn('text-xs font-medium', upcoming ? 'text-accent-strong' : 'text-muted-foreground')}>
                    {relativeDay(app.interviewDate)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start gap-3">
              <p className="text-sm leading-relaxed text-muted-foreground">No interview scheduled for this application.</p>
              <Link to={`/applications/${app.id}/edit`} className={buttonClass('secondary', 'sm')}>
                Add interview
              </Link>
            </div>
          )}
        </Section>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete application?"
        description={`This permanently removes your ${app.jobRole} application at ${app.companyName}.`}
        loading={busy}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={async () => {
          if (await remove(app)) navigate('/applications', { replace: true });
        }}
      />
    </>
  );
}
