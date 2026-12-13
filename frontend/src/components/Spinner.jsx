import { LoaderCircle } from 'lucide-react';

export default function Spinner({ label = 'Loading', className = '' }) {
  return (
    <div role="status" className={`flex items-center gap-2 text-sm text-muted-foreground ${className}`}>
      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
