import { ArrowRight, Briefcase, CalendarClock, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import InterviewList from '../components/InterviewList.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import Spinner from '../components/Spinner.jsx';
import MonthlyChart from '../components/dashboard/MonthlyChart.jsx';
import PipelineBar from '../components/dashboard/PipelineBar.jsx';
import RecentApplications from '../components/dashboard/RecentApplications.jsx';
import StatCard from '../components/dashboard/StatCard.jsx';
import StatusChart from '../components/dashboard/StatusChart.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useDashboardStats } from '../hooks/useApplications.js';
import { statusMeta } from '../lib/constants.js';
import { buttonClass } from '../lib/ui.js';
import { getErrorMessage } from '../services/api.js';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

const linkClass = 'flex items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4';

export default function DashboardPage() {
  const { user } = useAuth();
  const { stats, error, isLoading } = useDashboardStats();
  const firstName = user?.name?.split(' ')[0] ?? '';

  const newButton = (
    <Link to="/applications/new" className={buttonClass('primary')}>
      <Plus className="size-4" aria-hidden="true" />
      New application
    </Link>
  );

  if (error) return <p role="alert" className="text-sm text-destructive">{getErrorMessage(error)}</p>;
  if (isLoading || !stats) return <Spinner label="Loading dashboard" className="py-20" />;

  const { total, byStatus, responseRate, upcomingInterviews, timeline, recent } = stats;

  return (
    <>
      <PageHeader
        title={`${greeting()}${firstName ? `, ${firstName}` : ''}`}
        description={
          total
            ? `${total} application${total === 1 ? '' : 's'} tracked · ${responseRate}% have moved past Applied`
            : 'Add your first application to start building your pipeline.'
        }
        actions={newButton}
      />

      {total === 0 ? (
        <Section title="Your pipeline is empty">
          <EmptyState
            icon={Briefcase}
            title="No applications yet"
            description="Log a job or internship you've applied to and CareerTrack will chart its progress here."
            action={newButton}
          />
        </Section>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <StatCard label="Total" value={total} />
            <StatCard label="Applied" value={byStatus.Applied} dot={statusMeta('Applied').dot} />
            <StatCard label="Interviews" value={byStatus.Interview} dot={statusMeta('Interview').dot} />
            <StatCard label="Selected" value={byStatus.Selected} dot={statusMeta('Selected').dot} />
            <StatCard label="Rejected" value={byStatus.Rejected} dot={statusMeta('Rejected').dot} />
          </div>

          <Section title="Pipeline" description="Where every application currently stands">
            <PipelineBar byStatus={byStatus} total={total} />
          </Section>

          <div className="grid gap-6 lg:grid-cols-3">
            <Section title="Applications by status" className="lg:col-span-2">
              <StatusChart byStatus={byStatus} />
            </Section>
            <Section
              title="Upcoming interviews"
              action={<Link to="/interviews" className={linkClass}>All <ArrowRight className="size-3" aria-hidden="true" /></Link>}
            >
              {upcomingInterviews.length ? (
                <InterviewList items={upcomingInterviews} />
              ) : (
                <EmptyState icon={CalendarClock} title="Nothing scheduled" description="Add an interview date to an application to see it here." />
              )}
            </Section>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Section title="Applied per month" description="Last 6 months">
              <MonthlyChart timeline={timeline} />
            </Section>
            <Section
              title="Recently updated"
              className="lg:col-span-2"
              action={<Link to="/applications" className={linkClass}>View all <ArrowRight className="size-3" aria-hidden="true" /></Link>}
            >
              <RecentApplications items={recent} />
            </Section>
          </div>
        </>
      )}
    </>
  );
}
