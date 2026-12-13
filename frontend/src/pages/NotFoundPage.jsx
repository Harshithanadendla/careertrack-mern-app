import { Link } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { buttonClass } from '../lib/ui.js';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center">
      <Logo />
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-semibold text-foreground">Page not found</h1>
        <p className="text-sm text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist.</p>
      </div>
      <Link to="/dashboard" className={buttonClass('primary')}>
        Go to dashboard
      </Link>
    </main>
  );
}
