'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="container py-24 md:py-36">
      <p className="font-medium text-brand-light">Error 500</p>
      <h1 className="page-title mt-3">Something went wrong</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        We encountered an unexpected error. Please try again or contact support if the problem persists.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={() => reset()} className="btn btn-primary">
          Try Again
        </button>
        <Link href="/" className="btn btn-secondary">
          Go Home
        </Link>
        <Link href="/contact-us" className="btn border-transparent text-muted hover:text-white">
          Contact Support
        </Link>
      </div>
    </div>
  );
}
