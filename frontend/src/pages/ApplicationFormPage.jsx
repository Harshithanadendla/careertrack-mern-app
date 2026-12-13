import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Spinner from '../components/Spinner.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useApplication, useRevalidateApplications } from '../hooks/useApplications.js';
import { getErrorMessage, getFieldErrors } from '../services/api.js';
import { createApplication, updateApplication } from '../services/applicationService.js';
import { BackLink } from './ApplicationDetailPage.jsx';

export default function ApplicationFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const toast = useToast();
  const revalidate = useRevalidateApplications();
  const { application, error, isLoading } = useApplication(id);
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState({});

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setServerErrors({});
    try {
      const saved = isEdit ? await updateApplication(id, payload) : await createApplication(payload);
      await revalidate();
      toast.success(isEdit ? 'Application updated' : `Added ${saved.companyName}`);
      navigate(`/applications/${saved.id}`, { replace: true });
    } catch (err) {
      setServerErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err, 'Could not save application'));
      setSubmitting(false);
    }
  };

  if (isEdit && isLoading) return <Spinner label="Loading application" className="py-20" />;
  if (isEdit && error) return <p role="alert" className="text-sm text-destructive">{getErrorMessage(error)}</p>;

  const backTo = isEdit ? `/applications/${id}` : '/applications';

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <PageHeader
        eyebrow={<BackLink to={backTo} label={isEdit ? application.companyName : 'Applications'} />}
        title={isEdit ? 'Edit application' : 'New application'}
        description={isEdit ? 'Update the details, status, or interview for this role.' : 'Log a role you have applied for.'}
      />
      <ApplicationForm
        key={application?.id ?? 'new'}
        initial={application}
        onSubmit={handleSubmit}
        submitting={submitting}
        serverErrors={serverErrors}
        submitLabel={isEdit ? 'Save changes' : 'Add application'}
        cancelTo={backTo}
      />
    </div>
  );
}
