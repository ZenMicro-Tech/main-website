import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container py-24 md:py-36">
      <p className="font-medium text-brand-light">Error 404</p>
      <h1 className="page-title mt-3">Page not found</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go Home
        </Link>
        <Link href="/contact-us" className="btn btn-secondary">
          Contact Support
        </Link>
      </div>
    </div>
  );
}
