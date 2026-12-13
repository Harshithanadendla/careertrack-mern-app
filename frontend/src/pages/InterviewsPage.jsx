import { CalendarClock, History } from 'lucide-react';
import EmptyState from '../components/EmptyState.jsx';
import InterviewList from '../components/InterviewList.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Section from '../components/Section.jsx';
import Spinner from '../components/Spinner.jsx';
import { useApplications } from '../hooks/useApplications.js';
import { getErrorMessage } from '../services/api.js';

export default function InterviewsPage() {
  const { applications, error, isLoading } = useApplications({ sort: 'interview', limit: 100 });

  if (isLoading) return <Spinner label="Loading interviews" className="py-20" />;
  if (error) return <p role="alert" className="text-sm text-destructive">{getErrorMessage(error)}</p>;

  const now = new Date();
  const upcoming = applications.filter((a) => new Date(a.interviewDate) >= now);
  const past = applications.filter((a) => new Date(a.interviewDate) < now).reverse();

  return (
    <>
      <PageHeader
        title="Interviews"
        description={
          upcoming.length
            ? `${upcoming.length} upcoming interview${upcoming.length === 1 ? '' : 's'}`
            : 'Interview dates you add to applications show up here.'
        }
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Upcoming" description="Soonest first">
          {upcoming.length ? (
            <InterviewList items={upcoming} />
          ) : (
            <EmptyState icon={CalendarClock} title="No upcoming interviews" description="Edit an application to add an interview date and round." />
          )}
        </Section>
        <Section title="Past" description="Most recent first">
          {past.length ? (
            <InterviewList items={past} muted />
          ) : (
            <EmptyState icon={History} title="No past interviews" description="Completed interviews will be listed here." />
          )}
        </Section>
      </div>
    </>
  );
}
