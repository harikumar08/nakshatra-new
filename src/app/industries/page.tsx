import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { industriesList } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Power transmission and distribution equipment engineered for power utilities, EPC contractors, industrial plants, renewable energy, and infrastructure.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Sector Expertise"
        title="Powering Critical Industries"
        description="Sector-engineered transformers, switchgear, substations, busducts, and cable trays supporting reliable energy delivery."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />

      <section className="bg-surface-container section-pad">
        <div className="container">
          <div className="grid-3-cards">
            {industriesList.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group h-full flex flex-col bg-surface border border-outline-variant rounded overflow-hidden hover:border-primary transition-colors duration-state-change"
              >
                <div className="aspect-video w-full bg-surface-container overflow-hidden">
                  <Electrical3DCanvas
                    variant={ind.scene}
                    mode="shared"
                    label={`${ind.name} 3D visual`}
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h2 className="font-headline text-headline-sm text-primary group-hover:text-electrical-orange transition-colors">
                    {ind.name}
                  </h2>
                  <p className="font-body text-body-sm text-secondary-text flex-1 text-pretty">
                    {ind.overview}
                  </p>
                  <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-md text-secondary-text">
                      {ind.metrics[0]?.value}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-label-lg text-primary">
                      <span>Explore Sector</span>
                      <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
