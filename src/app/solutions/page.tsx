import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { solutionsList } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Application-specific power distribution, utility infrastructure, solar pooling, substation, and EPC equipment solutions.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Engineering Solutions"
        title="Power Solutions for Every Project"
        description="Application-specific equipment packages engineered around your project voltage, load profile, harmonic limits, and site footprint."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="flex flex-col gap-10">
            {solutionsList.map((sol) => (
              <article
                key={sol.slug}
                id={sol.slug}
                className="bg-surface border border-outline-variant rounded overflow-hidden scroll-mt-24"
              >
                <div className="grid-2-feature p-6">
                  <div className="grid-2-feature-left flex flex-col gap-4">
                    <div className="inline-flex items-center gap-2 text-electrical-orange">
                      <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                        {sol.icon}
                      </span>
                      <span className="font-label text-label-md uppercase tracking-wider text-secondary-text">
                        Application Solution
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-primary">{sol.title}</h2>
                    <p className="font-body text-body-md text-secondary-text text-pretty">
                      {sol.detailedDesc}
                    </p>
                    <ul className="flex flex-col gap-2 pt-1">
                      {sol.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 font-body text-body-sm text-dark-text">
                          <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                            check_circle
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        href={`/rfq?product=${encodeURIComponent(sol.title)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors"
                      >
                        <span>Request Solution Proposal</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="grid-2-feature-right">
                    <div className="aspect-video w-full rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
                      <Electrical3DCanvas
                        variant={sol.scene}
                        mode="shared"
                        label={`${sol.title} 3D configuration`}
                      />
                    </div>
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
