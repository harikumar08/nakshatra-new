import React from "react";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderBannerProps {
  badge: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageHeaderBanner({
  badge,
  title,
  description,
  breadcrumbs,
}: PageHeaderBannerProps) {
  return (
    <section className="bg-primary text-on-primary py-12 border-b border-on-primary/15">
      <div className="container">
        <div className="flex flex-col gap-4 max-w-3xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-label text-label-md text-primary-container">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={crumb.label}>
                {index > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-on-primary transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-electrical-orange">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-xs bg-primary border border-on-primary/25">
            <span className="w-2 h-2 rounded-full bg-electrical-orange" aria-hidden="true" />
            <span className="font-label text-label-md text-on-primary uppercase tracking-wider">
              {badge}
            </span>
          </div>

          <h1 className="hero-title text-on-primary text-balance">{title}</h1>
          <p className="hero-subtitle font-body text-primary-container text-pretty">{description}</p>
        </div>
      </div>
    </section>
  );
}
