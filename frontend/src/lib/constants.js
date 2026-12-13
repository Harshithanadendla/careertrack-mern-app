export const STATUSES = [
  { value: 'Applied', dot: 'bg-status-applied', color: 'var(--status-applied)' },
  { value: 'Under Review', dot: 'bg-status-review', color: 'var(--status-review)' },
  { value: 'Shortlisted', dot: 'bg-status-shortlisted', color: 'var(--status-shortlisted)' },
  { value: 'Interview', dot: 'bg-status-interview', color: 'var(--status-interview)' },
  { value: 'Selected', dot: 'bg-status-selected', color: 'var(--status-selected)' },
  { value: 'Rejected', dot: 'bg-status-rejected', color: 'var(--status-rejected)' },
];

export const STATUS_VALUES = STATUSES.map((s) => s.value);

export const statusMeta = (value) => STATUSES.find((s) => s.value === value) ?? STATUSES[0];

export const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance'];

export const INTERVIEW_ROUNDS = [
  'Phone Screen',
  'Online Assessment',
  'Technical',
  'System Design',
  'Managerial',
  'HR',
  'Final',
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest applied' },
  { value: 'oldest', label: 'Oldest applied' },
  { value: 'company', label: 'Company A–Z' },
];
