import { Check } from 'lucide-react';

export default function Logo({ inverted = false }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`flex size-7 items-center justify-center rounded-md ${
          inverted ? 'bg-primary-foreground text-primary' : 'bg-primary text-primary-foreground'
        }`}
      >
        <Check className="size-4" strokeWidth={3} aria-hidden="true" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">CareerTrack</span>
    </span>
  );
}
