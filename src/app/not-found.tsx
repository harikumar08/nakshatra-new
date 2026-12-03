import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-surface section-pad">
      <div className="container">
        <div className="max-w-xl flex flex-col gap-4 py-12">
          <span className="font-label text-label-md text-electrical-orange uppercase tracking-wider">
            404 — Page Not Found
          </span>
          <h1 className="section-headline text-primary">Requested Page Unavailable</h1>
          <p className="font-body text-body-md text-secondary-text">
            The equipment page or technical document you requested could not be located. Return to the homepage or browse our product divisions.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
            >
              <span>Return Home</span>
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container transition-colors"
            >
              <span>Explore Products</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
