import { cardClass } from '../lib/ui.js';

export default function Section({ title, description, action, children, className = '' }) {
  return (
    <section className={`${cardClass} flex flex-col gap-4 p-5 ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
