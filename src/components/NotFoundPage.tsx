import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export function NotFoundPage({ onGoHome }: NotFoundPageProps) {
  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 sm:p-12 text-center shadow-sm">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[var(--bg-secondary)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-terracotta)]">
          Error 404
        </span>
        <h1 className="mt-4 font-heading font-extrabold text-7xl sm:text-8xl tracking-tight text-[var(--text-primary)]">
          404
        </h1>
        <h2 className="mt-2 font-heading font-bold text-2xl text-[var(--text-primary)]">
          Page Not Found
        </h2>
        <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          The page you are looking for does not exist or has been moved. Return to Aysha
          Riswan&apos;s Data Analyst portfolio.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-xs font-medium hover:bg-[var(--btn-primary-hover-bg)] hover:text-[var(--btn-primary-hover-text)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
