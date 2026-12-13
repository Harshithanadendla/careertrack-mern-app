import Logo from './Logo.jsx';
import StatusBadge from './StatusBadge.jsx';

const SAMPLE = [
  { company: 'Northwind Labs', role: 'Software Engineer Intern', status: 'Interview', note: 'Technical · Thu 2:30 PM' },
  { company: 'Atlas Freight', role: 'Data Analyst', status: 'Shortlisted', note: 'Recruiter replied' },
  { company: 'Fernway Health', role: 'Frontend Developer', status: 'Selected', note: 'Offer received' },
  { company: 'Quarry & Co.', role: 'Product Intern', status: 'Under Review', note: 'Applied 6 days ago' },
];

export default function AuthShell({ title, description, children, footer }) {
  return (
    <div className="flex min-h-svh">
      <aside className="hidden w-[46%] flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <Logo inverted />
        <div className="flex flex-col gap-8">
          <h2 className="max-w-md font-display text-4xl leading-tight font-semibold tracking-tight text-balance">
            Every application, one clear trail.
          </h2>
          <ol className="flex max-w-md flex-col gap-2" aria-label="Example applications">
            {SAMPLE.map((row, i) => (
              <li
                key={row.company}
                className="animate-rise flex items-center justify-between gap-3 rounded-lg bg-surface px-4 py-3 text-foreground shadow-sm"
                style={{ animationDelay: `${120 + i * 90}ms` }}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{row.company}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {row.role} · {row.note}
                  </p>
                </div>
                <StatusBadge status={row.status} />
              </li>
            ))}
          </ol>
        </div>
        <p className="text-sm text-primary-foreground/80">
          Track applications, status changes, and interview rounds without a spreadsheet.
        </p>
      </aside>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
          </div>
          {children}
          <p className="text-sm text-muted-foreground">{footer}</p>
        </div>
      </main>
    </div>
  );
}
