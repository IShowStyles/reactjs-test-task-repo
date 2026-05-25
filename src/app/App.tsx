import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '../shared/ui/ErrorBoundary/ErrorBoundary';
import { Spinner } from '../shared/ui/Spinner/Spinner';
import './app.css';

const WizardPage = lazy(() => import('../pages/wizard/ui/WizardPage'));

function ErrorFallback() {
  return (
    <div style={{ padding: '48px 24px', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '12px' }}>Something went wrong</h2>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
        An unexpected error occurred. Please refresh the page.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        style={{
          padding: '12px 24px',
          background: 'var(--color-primary)',
          color: '#fff',
          border: 'none',
          borderRadius: 'var(--radius-btn)',
          font: 'inherit',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Refresh
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <Suspense fallback={<Spinner />}>
        <WizardPage />
      </Suspense>
    </ErrorBoundary>
  );
}
