import { useCallback, useState } from 'react';
import { useToast } from '../context/ToastContext.jsx';
import { getErrorMessage } from '../services/api.js';
import { deleteApplication, updateApplicationStatus } from '../services/applicationService.js';
import { useRevalidateApplications } from './useApplications.js';

export function useApplicationActions() {
  const toast = useToast();
  const revalidate = useRevalidateApplications();
  const [pendingId, setPendingId] = useState(null);

  const changeStatus = useCallback(
    async (application, status) => {
      if (status === application.status) return;
      setPendingId(application.id);
      try {
        await updateApplicationStatus(application.id, status);
        await revalidate();
        toast.success(`${application.companyName} moved to ${status}`);
      } catch (error) {
        toast.error(getErrorMessage(error, 'Could not update status'));
      } finally {
        setPendingId(null);
      }
    },
    [revalidate, toast]
  );

  const remove = useCallback(
    async (application) => {
      setPendingId(application.id);
      try {
        await deleteApplication(application.id);
        await revalidate();
        toast.success(`Deleted ${application.companyName} application`);
        return true;
      } catch (error) {
        toast.error(getErrorMessage(error, 'Could not delete application'));
        return false;
      } finally {
        setPendingId(null);
      }
    },
    [revalidate, toast]
  );

  return { changeStatus, remove, pendingId };
}
