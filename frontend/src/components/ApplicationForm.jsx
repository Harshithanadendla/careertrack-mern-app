import { useState } from 'react';
import { Link } from 'react-router-dom';
import { INTERVIEW_ROUNDS, JOB_TYPES, STATUS_VALUES } from '../lib/constants.js';
import { toDateInput, toDateTimeInput, todayInput } from '../lib/format.js';
import { buttonClass, cardClass, inputClass } from '../lib/ui.js';
import FormField from './FormField.jsx';

function toFormState(app) {
  return {
    companyName: app?.companyName ?? '',
    jobRole: app?.jobRole ?? '',
    jobType: app?.jobType ?? 'Full-time',
    location: app?.location ?? '',
    applicationDate: app ? toDateInput(app.applicationDate) : todayInput(),
    status: app?.status ?? 'Applied',
    interviewDate: toDateTimeInput(app?.interviewDate),
    interviewRound: app?.interviewRound ?? '',
    notes: app?.notes ?? '',
  };
}

function validate(values) {
  const errors = {};
  if (!values.companyName.trim()) errors.companyName = 'Company name is required';
  if (!values.jobRole.trim()) errors.jobRole = 'Job role is required';
  if (!values.applicationDate) errors.applicationDate = 'Application date is required';
  if (values.interviewRound && !values.interviewDate) errors.interviewDate = 'Add a date for this interview round';
  return errors;
}

export default function ApplicationForm({ initial, onSubmit, submitting, serverErrors = {}, submitLabel, cancelTo }) {
  const [values, setValues] = useState(() => toFormState(initial));
  const [errors, setErrors] = useState({});
  const allErrors = { ...serverErrors, ...errors };

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    onSubmit({
      companyName: values.companyName.trim(),
      jobRole: values.jobRole.trim(),
      jobType: values.jobType,
      location: values.location.trim(),
      applicationDate: values.applicationDate,
      status: values.status,
      interviewDate: values.interviewDate ? new Date(values.interviewDate).toISOString() : null,
      interviewRound: values.interviewRound || null,
      notes: values.notes.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <fieldset className={`${cardClass} flex flex-col gap-5 p-5`}>
        <legend className="sr-only">Role details</legend>
        <h2 className="font-display text-base font-semibold text-foreground" aria-hidden="true">
          Role details
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="companyName" label="Company name" error={allErrors.companyName}>
            <input className={inputClass} value={values.companyName} onChange={set('companyName')} maxLength={100} placeholder="e.g. Stripe" autoComplete="organization" />
          </FormField>
          <FormField id="jobRole" label="Job role" error={allErrors.jobRole}>
            <input className={inputClass} value={values.jobRole} onChange={set('jobRole')} maxLength={100} placeholder="e.g. Frontend Engineer Intern" />
          </FormField>
          <FormField id="jobType" label="Job type" error={allErrors.jobType}>
            <select className={inputClass} value={values.jobType} onChange={set('jobType')}>
              {JOB_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </FormField>
          <FormField id="location" label="Location" optional error={allErrors.location}>
            <input className={inputClass} value={values.location} onChange={set('location')} maxLength={100} placeholder="e.g. Remote, Bengaluru" />
          </FormField>
          <FormField id="applicationDate" label="Application date" error={allErrors.applicationDate}>
            <input type="date" className={inputClass} value={values.applicationDate} onChange={set('applicationDate')} />
          </FormField>
          <FormField id="status" label="Status" error={allErrors.status}>
            <select className={inputClass} value={values.status} onChange={set('status')}>
              {STATUS_VALUES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      <fieldset className={`${cardClass} flex flex-col gap-5 p-5`}>
        <legend className="sr-only">Interview and notes</legend>
        <div className="flex flex-col gap-0.5" aria-hidden="true">
          <h2 className="font-display text-base font-semibold text-foreground">Interview & notes</h2>
          <p className="text-xs text-muted-foreground">Scheduled interviews appear on your dashboard and Interviews page.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="interviewDate" label="Interview date & time" optional error={allErrors.interviewDate}>
            <input type="datetime-local" className={inputClass} value={values.interviewDate} onChange={set('interviewDate')} />
          </FormField>
          <FormField id="interviewRound" label="Interview round" optional error={allErrors.interviewRound}>
            <select className={inputClass} value={values.interviewRound} onChange={set('interviewRound')}>
              <option value="">Not set</option>
              {INTERVIEW_ROUNDS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </FormField>
          <FormField
            id="notes"
            label="Notes"
            optional
            error={allErrors.notes}
            hint={`${values.notes.length}/2000`}
            className="sm:col-span-2"
          >
            <textarea
              className={`${inputClass} h-auto min-h-28 py-2 leading-relaxed`}
              value={values.notes}
              onChange={set('notes')}
              maxLength={2000}
              placeholder="Recruiter contact, prep topics, follow-up reminders…"
            />
          </FormField>
        </div>
      </fieldset>

      <div className="flex justify-end gap-2">
        <Link to={cancelTo} className={buttonClass('secondary')}>
          Cancel
        </Link>
        <button type="submit" disabled={submitting} className={buttonClass('primary')}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
