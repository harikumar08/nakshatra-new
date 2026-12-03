import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { servicesList } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Installation, Repairing, and Maintenance services for Transformers, Power Distribution Panels, and Load Break Switches by Nakshatra.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Field & Lifecycle Support"
        title="Our Services"
        description="Dedicated site Installation, expert fault-diagnosis Repairing, and comprehensive Maintenance services to ensure reliable operation and extended equipment lifespan."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="flex flex-col gap-8">
            {servicesList.map((srv) => (
              <article
                key={srv.slug}
                id={srv.slug}
                className="bg-surface border border-outline-variant rounded p-6 scroll-mt-24"
              >
                <div className="grid-2-feature">
                  <div className="grid-2-feature-left flex flex-col gap-4">
                    <div className="inline-flex items-center gap-3">
                      <div className="w-11 h-11 rounded-sm bg-surface-container border border-outline-variant flex items-center justify-center">
                        <span className="material-symbols-outlined text-headline-md text-electrical-orange" aria-hidden="true">
                          {srv.icon}
                        </span>
                      </div>
                      <h2 className="font-headline text-headline-md text-primary">{srv.title}</h2>
                    </div>
                    <p className="font-body text-body-md text-secondary-text text-pretty">
                      {srv.description}
                    </p>
                    <div>
                      <Link
                        href={`/rfq?product=${encodeURIComponent(`${srv.title} Service`)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
                      >
                        <span>Request {srv.title} Support</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="grid-2-feature-right flex flex-col gap-3">
                    <h3 className="font-headline text-title-md text-primary">Service Scope</h3>
                    <ul className="flex flex-col gap-2.5">
                      {srv.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-3 p-3.5 rounded-sm bg-surface-container border border-outline-variant"
                        >
                          <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                            check_circle
                          </span>
                          <span className="font-body text-body-sm text-dark-text">{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
