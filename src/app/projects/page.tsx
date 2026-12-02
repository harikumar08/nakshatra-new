import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { projectsList } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Representative utility substation, renewable solar pooling, and industrial manufacturing electrical equipment deployments.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Project Deployments"
        title="Supporting Power Infrastructure"
        description="Representative power transmission and distribution installations across utility grids, renewable energy parks, and process industries."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-3-cards">
            {projectsList.map((proj) => (
              <article
                key={proj.slug}
                className="h-full flex flex-col bg-surface border border-outline-variant rounded overflow-hidden"
              >
                <div className="aspect-video w-full bg-surface-container overflow-hidden">
                  <Electrical3DCanvas
                    variant={proj.scene}
                    mode="shared"
                    label={`${proj.title} 3D visual`}
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <span className="font-label text-label-md text-electrical-orange uppercase">
                    {proj.capacity}
                  </span>
                  <h2 className="font-headline text-headline-sm text-primary">{proj.title}</h2>
                  <p className="font-body text-body-sm text-secondary-text text-pretty">{proj.summary}</p>
                  <dl className="flex flex-col gap-1.5 text-body-sm flex-1 pt-2">
                    <div className="flex justify-between gap-2 border-b border-outline-variant pb-1.5">
                      <dt className="text-secondary-text">Application</dt>
                      <dd className="text-dark-text font-medium text-right">{proj.application}</dd>
                    </div>
                    <div className="flex justify-between gap-2 pt-1">
                      <dt className="text-secondary-text">Equipment Supplied</dt>
                      <dd className="text-dark-text font-medium text-right">{proj.equipmentSupplied}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange pt-2 transition-colors"
                  >
                    <span>View Project Case Study</span>
                    <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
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
