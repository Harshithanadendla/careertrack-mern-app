import { Search } from 'lucide-react';
import { JOB_TYPES, SORT_OPTIONS, STATUS_VALUES } from '../../lib/constants.js';
import { inputClass } from '../../lib/ui.js';

export default function ApplicationFilters({ search, onSearch, status, onStatus, jobType, onJobType, sort, onSort }) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <label htmlFor="search" className="sr-only">
          Search by company name
        </label>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          id="search"
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by company"
          maxLength={100}
          className={`${inputClass} pl-9`}
        />
      </div>
      <div className="grid grid-cols-3 gap-2 lg:flex">
        <select aria-label="Filter by status" value={status} onChange={(e) => onStatus(e.target.value)} className={`${inputClass} lg:w-40`}>
          <option value="All">All statuses</option>
          {STATUS_VALUES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select aria-label="Filter by job type" value={jobType} onChange={(e) => onJobType(e.target.value)} className={`${inputClass} lg:w-36`}>
          <option value="All">All types</option>
          {JOB_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select aria-label="Sort applications" value={sort} onChange={(e) => onSort(e.target.value)} className={`${inputClass} lg:w-40`}>
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
