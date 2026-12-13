import { useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, Plus, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import EmptyState from '../components/EmptyState.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Spinner from '../components/Spinner.jsx';
import ApplicationFilters from '../components/applications/ApplicationFilters.jsx';
import ApplicationsTable from '../components/applications/ApplicationsTable.jsx';
import { useApplicationActions } from '../hooks/useApplicationActions.js';
import { useApplications } from '../hooks/useApplications.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { buttonClass, cardClass } from '../lib/ui.js';
import { getErrorMessage } from '../services/api.js';

const PAGE_SIZE = 10;

export default function ApplicationsPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [jobType, setJobType] = useState('All');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);
  const debouncedSearch = useDebounce(search.trim(), 300);

  const { applications, pagination, error, isLoading } = useApplications({
    search: debouncedSearch,
    status,
    jobType,
    sort,
    page,
    limit: PAGE_SIZE,
  });
  const { changeStatus, remove, pendingId } = useApplicationActions();

  const resetPage = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const filtersActive = debouncedSearch || status !== 'All' || jobType !== 'All';

  const confirmDelete = async () => {
    const ok = await remove(toDelete);
    if (ok) {
      if (applications.length === 1 && page > 1) setPage((p) => p - 1);
      setToDelete(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Applications"
        description={`${pagination.total} ${filtersActive ? 'matching' : 'total'} application${pagination.total === 1 ? '' : 's'}`}
        actions={
          <Link to="/applications/new" className={buttonClass('primary')}>
            <Plus className="size-4" aria-hidden="true" />
            New application
          </Link>
        }
      />

      <ApplicationFilters
        search={search}
        onSearch={resetPage(setSearch)}
        status={status}
        onStatus={resetPage(setStatus)}
        jobType={jobType}
        onJobType={resetPage(setJobType)}
        sort={sort}
        onSort={resetPage(setSort)}
      />

      <div className={`${cardClass} overflow-hidden`}>
        {isLoading ? (
          <Spinner label="Loading applications" className="justify-center py-16" />
        ) : error ? (
          <p role="alert" className="p-6 text-sm text-destructive">{getErrorMessage(error)}</p>
        ) : applications.length === 0 ? (
          filtersActive ? (
            <EmptyState icon={SearchX} title="No matches" description="Try a different company name or clear the filters." />
          ) : (
            <EmptyState
              icon={Briefcase}
              title="No applications yet"
              description="Every role you apply for will be listed here."
              action={
                <Link to="/applications/new" className={buttonClass('primary')}>
                  <Plus className="size-4" aria-hidden="true" />
                  Add your first application
                </Link>
              }
            />
          )
        ) : (
          <ApplicationsTable
            items={applications}
            pendingId={pendingId}
            onStatusChange={changeStatus}
            onDelete={setToDelete}
          />
        )}
      </div>

      {pagination.pages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-between text-sm text-muted-foreground">
          <span className="tabular-nums">
            Page {pagination.page} of {pagination.pages}
          </span>
          <div className="flex gap-2">
            <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className={buttonClass('secondary', 'sm')}>
              <ChevronLeft className="size-4" aria-hidden="true" />
              Previous
            </button>
            <button type="button" disabled={page >= pagination.pages} onClick={() => setPage((p) => p + 1)} className={buttonClass('secondary', 'sm')}>
              Next
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete application?"
        description={toDelete ? `This permanently removes your ${toDelete.jobRole} application at ${toDelete.companyName}.` : ''}
        loading={Boolean(toDelete) && pendingId === toDelete?.id}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
